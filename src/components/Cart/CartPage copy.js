import React, {useState, useRef, useEffect, useContext} from 'react';
import {
  StyleSheet,
  Text,
  Alert,
  View,
  TextInput,
  Modal,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Global from '../../utility/Global';
import * as UI from '../../components/UI/UI';
import _Layout from '../../components/_Layout';
import {fonts, colors, images} from '../../components/Design';
import Tools from '../../components/UI/Tools';
import AsyncStorage from '@react-native-async-storage/async-storage';
import _Login from '../../../BAL/_Login';
import {bookNewOrder} from '../../utility/Order';
import axios from 'axios';
import Toast from 'react-native-simple-toast';
import {
  BASE_URL,
  USERS_LOGIN,
  FORGOT_PASSWORD,
  BOOK_ORDER,
  STAGING_URL,
} from '@env';
import GlobalContext from '../../context/GlobalContext';
import {useDispatch, useSelector} from 'react-redux';
import {
  editCart,
  removeAllItem,
  removeCart,
} from '../../redux/reducerSlice/CartSlice';

import {
  // addCartData,
  // addMobileNo,
  addPartyName,
  addRemarks,
} from '../../redux/reducerSlice/SampleSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Dimensions} from 'react-native';
import _Order from '../../../BAL/_Order';
import {useNavigation} from '@react-navigation/native';

const dummyData = [
  {id: 1, color: 'Red'},
  {id: 2, color: 'Blue'},
  {id: 3, color: 'Green'},
  {id: 4, color: 'White'},
  {id: 5, color: 'Yellow'},
  // Add more data as needed
];
const dummyProductDetails = {
  color: [],
  size: [],
  designNo: '',
  quantity: '',
  productID: '',
  // sizeTotal: null,
};
// const color = ['Red', 'Green', 'Blue', 'Yellow', 'Brown', 'Pink'];
// const size = ['S', 'M', 'L', 'XL', 'XXl', 'XXXL'];

const CartPage = props => {
  console.log('props', props);

  const navigation = useNavigation();

  const {orderDta, productDta} = props.route.params;

  const refInput = useRef();
  const refInput2 = useRef();

  const toolsRef = useRef();
  const {cartItems} = useSelector(state => state.cartsItems);
  const {partyName} = useSelector(state => state.count);

  const dispatch = useDispatch();
  const globalContext = useContext(GlobalContext);
  const [cartDetails, setCartDetails] = useState([]);
  const [updateState, setUpdateState] = useState(true);
  const [productDetails, setProductDetails] = useState({
    id: null,
    designNo: '',
    mrp: 0,
    wsp: 0,
    hsnID: 0,
    gst: 0,
    sizeID: 0,
    size: '',
    sortNum: null,
  });

  const [cartCount, setCartCount] = useState(0);
  //   const [totalPrice, setTotalPrice] = useState(0.0);
  const [modalVisible, setModalVisible] = useState(false);
  const [dataState, setDataState] = useState();
  const [totalQuantity, setTotalQuantity] = useState(0);
  const [sizeTotal, setsizeTotal] = useState(null);
  const [cartData, setcartData] = useState([]);
  const [productId, setproductId] = useState([]);
  const [designNo, setDesignNo] = useState([]);
  const [productSize, setProductSize] = useState([]);
  const [editDta, seteditDta] = useState(-1);
  const [editOrderId, seteditOrderId] = useState();
  const [partyData, setPartyData] = useState();
  const [remarks, setRemarks] = useState('');
  const [sSizeView, setTotalQuantityView] = useState('');
  const [quantityValue, setquantityValue] = useState(false);
  const [partyNameSavedData, setNameSavedData] = useState('');
  const [productDetailsModal, setProductDetailsModal] =
    useState(dummyProductDetails);
  const [orderData, setorderData] = useState();
  const [data, setData] = useState(dummyData);

  const {cartAllDetails, remarkData} = useSelector(state => state.count);

  const productData = props.route.params?.scanData;

  console.log('orderDta', orderDta);

  useEffect(() => {
    setorderData(productDta);
  }, []);

  console.log('data', data);

  useEffect(() => {
    const arr = [];
    productDta.products.forEach(item => {
      // const totalQuantity=item.sizeandQties.reduce((acc, obj) => acc + Number(obj?.quantity),
      // 0);
      const colorArr = [];
      let obj = {};
      let totalQuantity = 0;
      let sizeTotal = {};
      item.sizeandQties.forEach(item => {
        totalQuantity += Number(item.quantity);
        obj = {
          ...obj,
          [item.color]: {
            size: obj[item.color]
              ? [...obj[item.color].size, item.size]
              : [item.size],
            quantity: obj[item.color]
              ? [...obj[item.color].quantity, item.quantity]
              : [item.quantity],
          },
        };
        sizeTotal = {
          ...sizeTotal,
          [item.size.trim()]: item.quantity,
        };
      });
      console.log('obj', obj);
      const size = obj[Object.keys(obj)[0]].size;
      const newArr = Object.keys(obj).map((color, idx) => {
        console.log('color', color);
        colorArr.push(color.trim());
        return {
          id: idx + 1,
          color: color.trim(),
          sizeDataArr: obj[color].size.map((item, id) => ({
            size: item.trim(),
            quantity: obj[color].quantity[id],
            firstEntry: false,
            Color: color.trim(),
            sizeID: item.trim(),
            Colorid: null,
            Rate: null,
          })),
          // sizes: obj[color].size,
          // quantities: obj[color].quantity,
        };
      });
      console.log('newArr', newArr);
      const newObj = {
        designNo: item.designNo,
        quantity: totalQuantity,
        productID: item.productID,
        data: newArr,
        color: colorArr,
        size: size,
        sizeTotal: sizeTotal,
      };
      arr.push(newObj);
    });

    console.log('arr', arr);
    setcartData(arr);
    setProductDetailsModal(dummyProductDetails);
    setRemarks(productDta?.remarks);

    const userOnner = async () => {
      dispatch(addPartyName(orderDta?.partyName));
    };
    userOnner();
  }, [productDta]);

  console.log('cartData=-=-->>>', cartData);

  useEffect(() => {
    if (cartAllDetails) {
      setcartData(cartAllDetails);
      setRemarks(remarkData);
    }
  }, []);

  useEffect(() => {
    const productData = props.route.params?.scanData;
    if (productData) {
      const color = productData[0]?.colors;
      const size = productData[0]?.sizes;
      const arr = color.map((item1, idx) => ({
        id: idx + 1,
        color: item1,
        sizeDataArr: size.map((item, idx) => ({
          size: item,
          quantity: '',
          firstEntry: false,
          Color: item1,
          sizeID: null,
          Colorid: null,
          Rate: null,
        })),
      }));
      console.log('gbghy=>', arr);
      setData(arr);
      setproductId(prev => [...prev, {did: productData[0]?.productID}]);
      setDesignNo(prev => [...prev, {designNo: productData[0]?.designNo}]);
      setProductSize(prev => [...prev, {productSize: productData[0]?.sizes}]);
      setProductDetailsModal(prev => ({
        ...prev,
        size,
        color,
        designNo: productData[0]?.designNo,
        quantity: totalQuantity,
        productID: productData[0]?.productID,
        // sizeTotal: sizeTotal,
      }));

      cartData.map((item, row1) => {
        if (productData[0].designNo === item.designNo) {
          seteditDta(row1);
          setData(item.data);
          setProductDetailsModal({
            size: item.size,
            color: item.color,
            designNo: item.designNo,
            quantity: item.quantity,
            productID: item.productID,
          });
          setsizeTotal(item.sizeTotal);
          setTotalQuantityView(item.quantity);
          setTotalQuantity(item.quantity);
          setModalVisible(true);
        }
      });
    }

    // const userPhone = async () => {
    //   const userOnner1 = await AsyncStorage.getItem('userOnner');
    //   const mobileNO = JSON.parse(userOnner1);
    //   console.log('mobileNO', mobileNO);
    //   dispatch(addMobileNo(mobileNO.mobile));
    // };
    // userPhone();

    // const userOnner = async () => {
    //   const userOnner1 = await AsyncStorage.getItem('userOnner');
    //   const partNME = JSON.parse(userOnner1);
    //   dispatch(addPartyName(partNME.partyName));
    // };
    // userOnner();
  }, [props.route.params?.scanData]);

  // useEffect(() => {
  //   const userOnner = async () => {
  //     const userOnner1 = await AsyncStorage.getItem('userOnner');
  //     const partNME = JSON.parse(userOnner1);
  //     dispatch(addPartyName(partNME.partyName));
  //   };
  //   userOnner();
  // }, []);

  useEffect(() => {
    if (productData) {
      setModalVisible(true);
    }
  }, [productData]);

  const backToScan = async () => {
    const userOnner = await AsyncStorage.getItem('userOnner');
    props.navigation.navigate('Scan', {
      // userOnner,
      cartDetails: cartDetails,
      updateState: 'ab',
      isEmthy: false,
    });
    // setUpdateState(true);
  };

  const handleSetSize = (size, value, row, column, arr) => {
    const copyData = [...data];

    const checkValueEnterOrNot = copyData[row].sizeDataArr.filter(
      (item, idx) => {
        const bool = item.firstEntry;
        console.log(bool);
        if (bool === true && idx === column) {
          return false;
        } else {
          return bool;
        }
      },
    );
    console.log(checkValueEnterOrNot);
    // console.log('hgygygyygy',copyData[row])
    if (value === '.') {
      Alert.alert('Please enter valid value');
      return;
    }
    console.log(checkValueEnterOrNot);
    if (checkValueEnterOrNot.length === 0 && value != 0) {
      // not typed first time typed
      const newCopyDataArr = copyData[row].sizeDataArr.map((item, col) => {
        if (col === column) {
          console.log('Hello');
          return {
            ...item,
            quantity: value,
            firstEntry: true,
          };
        } else {
          return {
            ...item,
            quantity: value,
          };
        }
      });

      const newObj = {...copyData[row], sizeDataArr: newCopyDataArr};
      copyData[row] = newObj;
      setData([...copyData]);
      calculateTotals([...copyData]);
      setquantityValue(true);
    } else {
      const arr = [...copyData[row].sizeDataArr];
      arr[column] = {
        ...arr[column],
        quantity: value,
        firstEntry: true,
      };
      console.log(arr);
      copyData[row] = {
        ...copyData[row],
        sizeDataArr: arr,
      };
      console.log('gfsyfwydfyud=======>', copyData);
      setData([...copyData]);
      calculateTotals([...copyData]);
      setquantityValue(true);
    }
  };

  console.log('data', data);

  const calculateTotals = data => {
    let arrDta = null;
    let total = 0;

    data.forEach(item => {
      item?.sizeDataArr?.forEach(item => {
        let sizeTotal = arrDta?.[item.size]
          ? arrDta?.[item.size] + Number(item.quantity)
          : 0 + Number(item.quantity);
        const obj = {...arrDta, [item.size]: sizeTotal};
        arrDta = obj;
        total += item.quantity !== '' ? Number(item.quantity) : 0;
      });
    });
    setsizeTotal(arrDta);

    setTotalQuantity(total);
    console.log(total);
  };

  const handleSave = async () => {
    if (totalQuantity <= 0) {
      Alert.alert('Please fill any one field');
      return;
    }
    if (editDta >= 0) {
      const newArr = [...cartData];
      newArr[editDta] = {
        ...productDetailsModal,
        data,
        quantity: totalQuantity,
        sizeTotal: sizeTotal,
      };
      // const stringData = JSON.stringify(newArr);
      // await dispatch(addCartData(newArr));
      setcartData(newArr);
      setData(dummyData);
      setProductDetailsModal(dummyProductDetails);
    } else {
      setcartData(prev => {
        const newArr = [
          ...prev,
          {
            ...productDetailsModal,
            data,
            quantity: totalQuantity,
            sizeTotal: sizeTotal,
          },
        ];
        // const stringData = JSON.stringify(newArr);
        // dispatch(addCartData(newArr));
        return newArr;
      });
      setData(dummyData);
      setProductDetailsModal(dummyProductDetails);
    }
    setquantityValue(false);
    setsizeTotal();
    setTotalQuantity(0);
    setModalVisible(false);
    seteditDta(-1);
    return quantityValue;
  };

  const handleEdit = (designNo, id) => {
    console.log('id', id);
    seteditDta(id);
    cartData.map((item, row1) => {
      // const newArr = [...item.sizeDataArr];
      if (item.designNo === designNo) {
        setData(item.data);
        setProductDetailsModal({
          size: item.size,
          color: item.color,
          designNo: item.designNo,
          quantity: item.quantity,
          productID: item.productID,
        });
        setsizeTotal(item.sizeTotal);
        setTotalQuantityView(item.quantity);
        setTotalQuantity(item.quantity);
        setModalVisible(true);
      }
    });
  };

  const handleDeleteCartData = async value => {
    let filterData = cartData.filter(item => item.designNo !== value);
    // const stringData = JSON.stringify(filterData);
    // await dispatch(addCartData(filterData));
    setcartData(filterData);
  };

  const handleCancel = () => {
    handleSave();
    setModalVisible(!modalVisible);
    // setquantityValue(false)
  };

  // const {mobileNo} = useSelector((state) => state.count);

  console.log('cartData-=-=--=->>>>>', cartData);

  const handleCheckout = async () => {
    // const userOnner = await AsyncStorage.getItem('userOnner');
    // const userOnnerP = JSON.parse(userOnner);
    const CRD = await globalContext.getUCRD();

    const data = cartData.map((item1, idx1) => {
      let list = [];
      item1.data.forEach((item2, idx2) => {
        list = [...list, ...item2.sizeDataArr];
      });
      // console.log('details', userOnnerP, CRD);

      return {
        productID: item1.productID,
        designNo: item1.designNo,
        sizeandQties: list,
      };
    });

    const updateData = {
      PartyID: productDta.partyID,
      UserID: CRD.USERID,
      ExpectedDate: productDta?.expectedDate,
      Remarks: remarks,
      SOId: productDta?.soId,
      products: data,
    };

    // console.log('cartData-=-=--=->>>>>', cartData);
    // console.log('updateData-=-=--=->>>>>', updateData);

    if (cartData.length == 0) {
      Toast.show('You need to scan the order', Toast.LONG, Toast.TOP, [
        'UIAlertController',
      ]);
    } else {
      try {
        toolsRef.current.showLoader();
        let req = await new _Order().editOrder(updateData);
        console.log('req', req);
        if (req != false) {
          setCartDetails([]);
          setRemarks('');
          setcartData([]);
          // await dispatch(addCartData([]));
          await dispatch(addRemarks(null));
          await dispatch(addPartyName(null));
          toolsRef.current.hideLoader();
          Alert.alert('', 'Order Successfully updated');
          navigation.navigate('MyOrder');
        } else {
          toolsRef.current.hideLoader();
          Alert.alert('Error', 'Some error found');
          setCartDetails([]);
          setRemarks('');
          setcartData([]);
          // props.navigation.navigate('CreateNewOrder');
        }
      } catch (error) {
        toolsRef.current.hideLoader();
      }
    }
  };

  const handleRemoveOrder = () => {};

  // console.log('data', data);

  return (
    <_Layout
      tools={<Tools ref={toolsRef} />}
      cartCount={cartCount}
      title="All Cart Details "
      {...props}>
      <View style={styles.container}>
        {/* <View style={{width: '40%', marginTop: 10, alignSelf: 'flex-end'}}>
          <TouchableOpacity
            style={{
              backgroundColor: colors.violet,
              padding: 15,
              borderRadius: 18,
              flexDirection: 'row',
            }}
            onPress={() => {
              Alert.alert('Alert!', 'Are you sure you want to remove order?', [
                {
                  text: 'Cancel',
                  onPress: () => console.log('Cancel Pressed'),
                  style: 'cancel',
                },
                {
                  text: 'OK',
                  onPress: async () => {
                    await dispatch(addCartData([]));
                    await dispatch(addRemarks(''));
                    await dispatch(addMobileNo(''));
                    await dispatch(addPartyName(''));
                    props.navigation.navigate('CreateNewOrder');
                  },
                },
              ]);
            }}>
            <Text style={{fontSize: 15, color: '#000', textAlign: 'center'}}>
              Remove order
            </Text>
            <MaterialCommunityIcons name="delete" color={'#000'} size={20} />
          </TouchableOpacity>
        </View> */}
        <UI.Flex style={{padding: 6}}>
          <Text style={{fontWeight: 'bold'}}>Party Name:</Text>
          <Text>{orderDta?.partyName}</Text>
        </UI.Flex>
        <View style={{padding: 8, flexDirection: 'row'}}>
          <Text style={{fontWeight: 'bold', marginTop: '2%'}}>Remarks:</Text>
          <TextInput
            editable
            // onChange={}
            multiline={true}
            numberOfLines={2}
            onChangeText={text => {
              dispatch(addRemarks(text));
              setRemarks(text);
            }}
            value={remarks}
            style={{
              padding: 2,
              margin: 0,
              textAlignVertical: 'top',
              width: '60%',
              borderRadius: 4,
              borderWidth: 1,
              borderColor: '#000',
              color: '#000',
              marginLeft: '3%',
            }}
          />
        </View>

        {/* <KeyboardAwareScrollView keyboardShouldPersistTaps="always"> */}
        <View
          style={{
            maxWidth: '100%',
            height: '100%',
            paddingLeft: 10,
            paddingRight: 10,
            paddingTop: 5,
            width: '100%',
            flex: 1,
          }}>
          <View>
            {data.length > 0 ? (
              <View>
                <ScrollView>
                  {cartData?.map((value, id) => (
                    <View
                      key={id}
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        backgroundColor: '#fff',
                        padding: 10,
                        borderRadius: 12,
                        margin: 5,
                      }}>
                      <View style={{flex: 5}}>
                        <Text style={{}}>{value?.designNo}</Text>
                        <View style={{flexDirection: 'row'}}>
                          {value?.data?.map(
                            (item, index) =>
                              index < 4 && (
                                <React.Fragment key={index}>
                                  <Text
                                    style={{
                                      textAlign: 'center',
                                      marginTop: '3%',
                                    }}>
                                    {item.color ? item.color : 'MIX'}
                                  </Text>
                                  {index < value?.data?.length - 1 && (
                                    <Text style={{marginTop: '3%'}}>,</Text>
                                  )}
                                </React.Fragment>
                              ),
                          )}
                          {value.data.length > 4 && (
                            <Text
                              style={{textAlign: 'center', margin: 5}}></Text>
                          )}
                        </View>
                        <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
                          {value?.size?.map((item, index) => (
                            <React.Fragment key={index}>
                              <Text
                                style={{
                                  textAlign: 'center',
                                  marginTop: '2%',
                                  ...(index % 4 === 3 ? {color: 'black'} : {}),
                                }}>
                                {item}
                              </Text>
                              {index < value.size.length - 1 && (
                                <Text style={{marginTop: '2%'}}> /</Text>
                              )}
                            </React.Fragment>
                          ))}
                        </View>
                      </View>
                      <View style={{flex: 2}}>
                        <View
                          style={{
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}>
                          <Text style={{fontWeight: '700'}}>Quantity</Text>
                          <Text style={{fontSize: 18, marginTop: '5%'}}>
                            {value.quantity}
                          </Text>
                        </View>
                      </View>

                      <View style={{flex: 0.6}}>
                        <TouchableOpacity
                          onPress={() => handleEdit(value?.designNo, id)}>
                          <MaterialCommunityIcons
                            name={'square-edit-outline'}
                            color={'#000'}
                            size={25}
                          />
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => handleDeleteCartData(value?.designNo)}
                          style={{marginTop: '85%'}}>
                          <MaterialCommunityIcons
                            name={'delete'}
                            color={'#000'}
                            size={25}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}
                </ScrollView>
              </View>
            ) : (
              ''
            )}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <UI.Container pl="10%" pr={10} mt={20} mb={30}>
            <UI.ButtonViolet
              text="UPDATE THE ORDER"
              onPress={() => handleCheckout()}
            />
          </UI.Container>
          <UI.Container pl="20%" pr="10%" mt={4} mb={5}>
            <UI.ButtonViolet text="SCAN PRODUCT" onPress={backToScan} />
          </UI.Container>
        </View>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={{alignSelf: 'flex-start'}}>
              {/* <Text style={{fontSize: 16}}>
                Product ID: {productData[0].productID}
              </Text> */}
              <Text style={{fontSize: 16}}>
                Design no: {productDetailsModal.designNo}
              </Text>
              {/* <Text style={{fontSize: 18}}>Total amount: 1000</Text> */}
            </View>
            <ScrollView horizontal style={{marginTop: '6%'}}>
              <View>
                <View style={styles.headerRow}>
                  <Text style={[styles.headerCell, {width: 100}]}>Color</Text>
                  {productDetailsModal.size?.map(item => {
                    return <Text style={styles.headerCell}>{item}</Text>;
                  })}
                </View>
                <ScrollView style={styles.dataContainer}>
                  {data?.map((item, row) => (
                    <View style={styles.row} key={item.id}>
                      {console.log('item', item)}
                      {item.color === ' ' ? (
                        <View
                          style={[
                            styles.cell,
                            {
                              width: 100,
                              justifyContent: 'center',
                              alignItems: 'center',
                            },
                          ]}>
                          <Text
                            style={{
                              color: '#000',
                              fontSize: 15,
                              textAlign: 'center',
                            }}>
                            MIX
                          </Text>
                        </View>
                      ) : (
                        <Text style={[styles.cell, {width: 100}]}>
                          {item.color}
                        </Text>
                      )}
                      {item.sizeDataArr?.map((item1, column) => {
                        return (
                          <TextInput
                            style={[styles.input]}
                            placeholder="QTY"
                            onChangeText={newText =>
                              handleSetSize(
                                item1.size,
                                newText,
                                row,
                                column,
                                item.sizeDataArr,
                              )
                            }
                            value={item1.quantity}
                            keyboardType="number-pad"
                            maxLength={4}
                          />
                        );
                      })}
                    </View>
                  ))}

                  <View style={{flexDirection: 'row'}}>
                    <Text
                      style={[
                        styles.input,
                        {
                          width: 95,
                          textAlign: 'center',
                          fontWeight: '700',
                          backgroundColor: '#f1f1f1',
                        },
                      ]}>
                      Total
                    </Text>
                    {productDetailsModal.size.map((item, row) => (
                      <Text
                        style={[
                          styles.input,
                          {
                            width: 50,
                            fontWeight: '700',
                            backgroundColor: '#f1f1f1',
                          },
                        ]}>
                        {sizeTotal?.[item]}
                      </Text>
                    ))}
                  </View>
                </ScrollView>
              </View>
            </ScrollView>
            {/* {cartData.map((item, id) => ( */}
            <View>
              <Text style={{fontSize: 16, fontWeight: '700'}}>
                Total Quantity: {totalQuantity}
              </Text>
            </View>
            {/* ))} */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <TouchableOpacity
                style={[styles.button, styles.buttonClose]}
                onPress={() => handleSave()}>
                <Text style={styles.textStyle}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.buttonClose, {marginLeft: '10%'}]}
                onPress={() => handleCancel()}>
                <Text style={styles.textStyle}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </_Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    height: '100%',
    padding: 10,
  },
  contentContainer: {
    maxWidth: '100%',
    height: '100%',
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 20,
    width: '100%',
    flex: 1,
  },
  header: {
    textAlign: 'center',
    margin: 3,
    paddingHorizontal: 1,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    width: '20%',
  },
  productContainer: {
    margin: 3,
    paddingHorizontal: 6,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productText: {
    fontSize: 12,
    textAlign: 'center',
    width: '25%',
  },
  quantityContainer: {
    width: '20%',
    textAlign: 'center',
    marginRight: 10,
  },
  quantityInput: {
    padding: 1,
    width: '70%',
    borderRadius: 4,
    height: 25,
    marginRight: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    color: '#000',
  },
  removeText: {
    fontSize: 20,
    width: 70,
    color: 'red',
  },
  totalContainer: {
    margin: 1,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalText: {
    fontWeight: 'bold',
    paddingRight: 20,
  },
  buttonContainer: {
    position: 'relative',
    width: '100%',
    justifyContent: 'center',
    margin: 'auto',
    bottom: 10,
  },

  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 15,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    height: '85%',
  },
  button: {
    borderRadius: 20,
    padding: 15,
    elevation: 2,
    marginTop: '5%',
    width: 110,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
  table: {
    // flex:1,
    // borderWidth: 1,
    borderColor: '#D3D3D3',
    // height: 300,
    // marginTop: '8%',
    overflow: 'scroll',
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#f1f1f1',
  },
  dataContainer: {
    maxHeight: Dimensions.get('window').height - 100, // Adjust according to your header height
  },
  row: {
    flexDirection: 'row',
    width: '100%',
  },
  headerCell: {
    fontSize: 14,
    textAlign: 'center',
    width: 55,
    // height:25,
    padding: 5,
    fontWeight: 'bold',
    borderWidth: 1,
    borderColor: '#D3D3D3',
  },
  cell: {
    width: 55,
    // height:25,

    padding: 5,
    // paddingTop: '3%',
    borderWidth: 1,
    borderColor: '#D3D3D3',
    textAlign: 'center',
    fontSize: 14,
  },
  input: {
    flex: 1,
    padding: 8,
    height: 40,
    width: 30,

    borderWidth: 1,
    // paddingHorizontal: 10,
    backgroundColor: '#fff',
    borderColor: '#D3D3D3',
    fontSize: 14,
  },
});

export default CartPage;
