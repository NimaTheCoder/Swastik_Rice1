import React, {useContext, useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {Text} from '../components/UI/UI';
import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import Tools from '../components/UI/Tools';
import GlobalContext from '../context/GlobalContext';
import {Date as DateUtility, General as Utility} from '../utility/Utility';
import {useDispatch} from 'react-redux';
import _Packing from '../../BAL/_Packing';
import Father from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import uuid from 'react-native-uuid';
import {
  addAllPendingDesign,
  addEditPacking,
  addPartyDetails,
  isEditModeOrNot,
} from '../redux/reducerSlice/PackingSlice';
const PackingOrderDetails = props => {
  const dispatch = useDispatch();
  const globalContext = useContext(GlobalContext);
  const toolsRef = useRef();
  const action = useRef(new _Packing()).current;

  const [refreshing, setRefreshing] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [loading, isLoading] = useState(false);
  const [allPacking, setAllPacking] = useState([]);

  useEffect(() => {
    const focused = props.navigation.addListener('focus', async () => {
      let count = globalContext.getCartCount();
      getPendingPackingDetails();
      const response = globalContext.getSelectedCatalogueList();
      let totalPrice = 0.0;
      if (response.length > 0) {
        totalPrice = Utility.updateAmount(response);
      }
      const CRD = await globalContext.getUCRD();
      if (CRD.ISCUSTOMER == true) {
        setCartCount(count);
        setIsCustomer(true);
      } else {
        setCartCount(count);
      }
    });

    const blur = props.navigation.addListener('blur', () => {
      setCartCount(0);
    });

    return () => {
      focused();
      blur();
    };
  }, []);

  const getPendingPackingDetails = async () => {
    isLoading(true);
    const response = await action.getPackingDetails();
    console.log('response', response);
    if (response) {
      setAllPacking(response?.result);
      isLoading(false);
    } else {
      isLoading(false);
      setAllPacking([]);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    getPendingPackingDetails();
    setRefreshing(false);
  };

  function extractUniqueSizes(data) {
    const sizes = new Set();
    data.forEach(item => {
      sizes.add(item.size);
    });
    return Array.from(sizes); // Convert Set to Array
  }

  function generateColorMap(sizeandQties) {
    const uniqueSizes = [...new Set(sizeandQties.map(item => item.size))];

    const colorMap = sizeandQties.reduce((map, {size, quantity, color}) => {
      if (!map[color]) {
        map[color] = {color};
      }
      map[color][size] = quantity;
      return map;
    }, {});

    return Object.values(colorMap).map(entry => {
      uniqueSizes.forEach(size => {
        if (!entry[size]) {
          entry[size] = '0';
        }
      });
      return entry;
    });
  }

  async function processCartons(cartons) {
    const processedCartons = [];
    for (let i = 0; i < cartons.length; i++) {
      const carton = cartons[i];
      const processedProduct = await processProduct(carton.products);
      processedCartons.push({
        Carton: carton.carton,
        Products: processedProduct,
      });
    }
    return processedCartons;
  }

  async function processProduct(products) {
    return Promise.all(
      products.map(async product => {
        const sizeAndQties = product.sizeandQties;
        const colorMap = await generateColorMap(sizeAndQties);
        const columns = await extractUniqueSizes(sizeAndQties);

        return {
          designNo: product.designNo,
          productID: product.productID,
          RetailerID: product.retailerID,
          id: uuid.v4(),
          RetailerName: '',
          tableData: colorMap,
          columns: columns,
          SizeandQties: sizeAndQties,
          SalesOrderID: product.salesOrderID,
        };
      }),
    );
  }

  const handelEdit = async el => {
    isLoading(true);
    const data = {
      partyId: el?.partyID,
      view: el?.mode,
    };
    const pendingOrders = await action.getPendingOrders(data);

    const response = await action.getPackingDetailsById(el?.packID);

    isLoading(false);

    if (response && pendingOrders) {
      const processedData = await processCartons(response.result);

      if (processedData) {
        dispatch(
          addPartyDetails({
            partyName: el.partyName,
            partyId: el.partyID,
            view: el.mode,
          }),
        );
        dispatch(
          isEditModeOrNot({
            packID: el.packID,
            isEdit: true,
          }),
        );
        dispatch(addAllPendingDesign(pendingOrders?.result));
        dispatch(addEditPacking({packingData: processedData}));
        props.navigation.navigate('AllOrderPacking', {
          openModal: false,
          scanData: [],
        });
      } else {
      }

      // response.result
    }
  };

  const handelDisPatch = async el => {
    const CRD = await globalContext.getUCRD();
    console.log('el', el);
    const data = {
      packId: el.packID,
      userid: CRD.USERID,
    };
    const pendingOrders = await action.packingDispatch(data);

    console.log('pendingOrders', pendingOrders);
  };

  return (
    <_Layout
      tools={<Tools ref={toolsRef} />}
      title="Packing "
      {...props}
      cartCount={cartCount}>
      {loading ? (
        <View
          style={{
            flex: 1,
            position: 'absolute',
            left: 0,
            zIndex: 123123,
            height: '100%',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.2)',
          }}>
          <ActivityIndicator size="large" color="#099fc4" />
        </View>
      ) : (
        <Text color="#000"></Text>
      )}

      <UI.Container>
        <ScrollView
          style={{marginBottom: 10}}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}>
          {!loading && allPacking?.length == 0 ? (
            <UI.Div mt={30}>
              <Text center size={15} color="#4b5563">
                Data Not Found
              </Text>
            </UI.Div>
          ) : null}
          {allPacking?.map((el, index) => (
            <UI.Div
              mb={20}
              key={index}
              style={{
                backgroundColor: '#fff',
                paddingHorizontal: 10,
                paddingTop: 12,
                paddingBottom: 12,
                borderRadius: 12,

                elevation: 1,
                width: '100%',
              }}>
              <UI.Div
                pt={10}
                pb={12}
                pl={10}
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: '#9ca3af',
                }}>
                <Text>
                  <Text bold>Party Name: </Text> {el.partyName}
                </Text>
                <Text mt={6}>
                  <Text bold>Packed Date:</Text>{' '}
                  {DateUtility.YYMMtoDDMM(
                    DateUtility.ConverDate(el.packedDate),
                  )}
                </Text>
              </UI.Div>
              <UI.Div
                height={40}
                // p={0}
                pl={6}
                pr={6}
                pt={2}
                pb={2}
                style={{
                  flexDirection: 'row',

                  alignItems: 'center',
                }}>
                <TouchableOpacity
                  style={{
                    width: '33.33%',
                    height: '100%',
                    borderRightWidth: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                  }}>
                  <TouchableOpacity
                    onPress={() => handelEdit(el)}
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      alignItems: 'center',
                      flexDirection: 'row',
                    }}>
                    <Text size={15} mr={6}>
                      Edit
                    </Text>
                    <Father name="edit" size={20} color="#099fc4" />
                  </TouchableOpacity>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={1}
                  style={{
                    width: '33.33%',
                    borderRightWidth: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                    height: '100%',
                  }}>
                  <View
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      flexDirection: 'row',
                    }}>
                    <Text size={15} mr={6} color="#94a3b8">
                      Share
                    </Text>
                    <Entypo
                      name="share"
                      size={20}
                      // color="#099fc4"
                      color="#94a3b8"
                    />
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  // onPress={() => handelDisPatch(el)}
                  style={{
                    width: '33.33%',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                    height: '100%',
                  }}>
                  <View
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      flexDirection: 'row',
                    }}>
                    <Text size={15} mr={6} color="#94a3b8">
                      Dispatch
                    </Text>
                    <MaterialCommunityIcons
                      name="cube-send"
                      size={20}
                      // color="#099fc4"
                      color="#94a3b8"
                    />
                  </View>
                </TouchableOpacity>
              </UI.Div>
            </UI.Div>
          ))}
        </ScrollView>
      </UI.Container>
    </_Layout>
  );
};

export default PackingOrderDetails;
