import React, {
  cloneElement,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import _Layout from '../components/_Layout';
import Tools from '../components/UI/Tools';
import _LayoutScanner from '../components/_layoutScanner';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import Toast from 'react-native-simple-toast';

import GlobalContext from '../context/GlobalContext';
import {Date as DateUtility, General as Utility} from '../utility/Utility';
import {
  ActivityIndicator,
  Alert,
  Animated,
  FlatList,
  Keyboard,
  LayoutAnimation,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableNativeFeedback,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useWindowDimensions,
  View,
} from 'react-native';

import {ButtonViolet, Container, Div, Flex, Text} from '../components/UI/UI';
import {colors} from '../components/Design';
import {useDispatch, useSelector} from 'react-redux';
import {
  addAllPacking,
  removeALlPacking,
  removePacking,
} from '../redux/reducerSlice/PackingSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import _Packing from '../../BAL/_Packing';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Dropdown} from 'react-native-element-dropdown';

const AllOrderPacking = props => {
  const translateY = useRef(new Animated.Value(500)).current;
  const dispatch = useDispatch();
  const {scanData} = props?.route?.params;

  const [tableData, setTableData] = useState([]);

  const {partyDetails, allPendingDesign, allPacking, isEdit, packID} =
    useSelector(state => state.packing);

  const [columns, setColumns] = useState([]);

  const [modalVisible, setModalVisible] = useState(true);

  const layout = useWindowDimensions();
  const globalContext = useContext(GlobalContext);
  const toolsRef = useRef();
  const [cartCount, setCartCount] = useState(0);
  const [show, setShow] = useState(allPacking?.length - 1);
  const [id, setId] = useState(null);
  const [designNo, setDesignNo] = useState(null);
  const [productID, setProductID] = useState(null);

  const [cartonList, setCartonList] = useState([]);
  const [cartonValue, setCartonValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  const [partyList, setPartyList] = useState([]);
  const [selectParty, setSelectParty] = useState(null);
  const [selectPartyName, setSelectPartyName] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [iseLoading, setIsLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [removeId, setRemoveId] = useState(null);

  const [showSaveModel, setShowSavingModal] = useState(false);

  const [salesOrderIdEdit, setSalesOrderIdEdit] = useState(null);
  // const [set]

  useEffect(() => {
    const focused = props.navigation.addListener('focus', async () => {
      setSalesOrderIdEdit(null);
      if (allPacking.length == 0) {
        setCartonValue(String(1));
        const newAPi = [
          {
            label: `Carton 1`,
            value: '1',
          },
        ];
        setCartonList(newAPi);
      } else {
        setCartonValue(String(allPacking.length));
        const newAPi = allPacking.map(el => {
          return {
            label: `Carton ${el.Carton}`,
            value: String(el.Carton),
          };
        });

        setCartonList(newAPi);
      }
      if (allPendingDesign?.length > 0) {
        const uniqueParties = allPendingDesign
          .filter(
            (el, index, self) =>
              self.findIndex(item => item.partyID === el.partyID) === index,
          )
          .map(el => ({
            value: `${el.partyID}`,
            label: el.partyName,
          }));

        setPartyList(uniqueParties);
        setSelectParty(uniqueParties[0]?.value);
        setSelectPartyName(uniqueParties[0]?.label);
      } else {
        setPartyList([
          {
            label: `${partyDetails.partyName.split('::')[0]}`,
            value: `${partyDetails.partyId}`,
          },
        ]);
        setSelectParty(`${partyDetails.partyId}`);
        setSelectPartyName(partyDetails.partyName.split('::')[0]);
      }
      // if (partyDetails.view == 0) {
      //   setSelectParty(uniqueParties[0]?.value);
      // } else {
      //   setSelectParty(uniqueParties[0]?.value);
      // }

      // setSelectParty()
    });

    const blur = props.navigation.addListener('blur', () => {
      setCartonValue(String(allPacking.length));
      const newAPi = allPacking.map(el => {
        return {
          label: `Carton ${el.Carton}`,
          value: String(el.Carton),
        };
      });
      setCartonList(newAPi);
    });

    return () => {
      focused();
      blur();
    };
  }, [allPacking]);

  useEffect(() => {
    const existingProduct = allPacking
      .flatMap(carton => carton.Products)
      .find(product => product.productID == scanData?.productID);

    // setTableData(existingProduct?.tableData);
    // setColumns(existingProduct?.columns);
    // setModalVisible(true);

    if (existingProduct && partyDetails.view == 0) {
      setModalVisible(false);
    } else {
      if (scanData?.openModal) {
        const colors = scanData.colors || [];
        const sizes = scanData.sizes?.map(size => size.trim()) || [];
        setColumns(sizes);

        const transformedData = colors.map(color => {
          const row = {color: color.trim()};
          sizes.forEach(size => {
            row[size] = '';
          });
          return row;
        });

        setProductID(Number(scanData?.productID));
        setDesignNo(scanData?.designNo);
        setId(scanData?.id);

        setTableData(transformedData);
        setModalVisible(true);
      } else {
        setModalVisible(false);
      }
    }
  }, [scanData]);

  const calculateTotals = () => {
    const totals = {};

    columns.forEach(size => {
      totals[size] = tableData.reduce(
        (sum, row) => sum + Number(row[size] || 0),
        0,
      );
    });

    return totals;
  };
  const renderTotalsRow = () => {
    const totals = calculateTotals();
    return (
      <View style={[styles.row, styles.headerRow]}>
        <Text style={[styles.cellx, styles.headerText]}>Total</Text>
        {columns.map(size => (
          <Text key={size} style={[styles.headerText, styles.cell]}>
            {totals[size]}
          </Text>
        ))}
      </View>
    );
  };
  // const handleInputChange = (value, rowIndex, key) => {
  //   const updatedData = [...tableData];
  //   updatedData[rowIndex][key] = value;
  //   setTableData(updatedData);
  // };
  const handleInputChange = (value, rowIndex, key) => {
    const updatedData = tableData.map((row, index) => {
      if (index === rowIndex) {
        const isFirstInput = Object.keys(row).every(
          k => k === 'color' || row[k] === '',
        );

        if (isFirstInput) {
          const updatedRow = {...row};
          Object.keys(updatedRow).forEach(k => {
            if (k !== 'color') updatedRow[k] = value;
          });
          return updatedRow;
        } else {
          return {...row, [key]: value};
        }
      }
      return row;
    });

    setTableData(updatedData);
  };

  const renderRow = ({item, index}) => (
    <View style={styles.row}>
      <Text style={styles.cellx}>
        {item.color == null || item.color == '' ? 'MIX' : item.color}
      </Text>
      {columns.map(size => (
        <TextInput
          key={`${size}-${index}`}
          style={styles.input}
          keyboardType="numeric"
          value={item[size]?.toString() || ''}
          onChangeText={value => handleInputChange(value, index, size)}
        />
      ))}
    </View>
  );

  const transformDataForSave = () => {
    const transformedData = [];
    tableData.forEach(row => {
      const {color, ...sizes} = row; // Separate the color and sizes
      Object.entries(sizes).forEach(([size, quantity]) => {
        if (quantity) {
          // Include only if quantity is non-empty
          transformedData.push({
            size,
            quantity: Number(quantity), // Convert to a number if needed
            color,
          });
        }
      });
    });

    return transformedData;
  };

  const handleSave = add => {
    const transformedData = transformDataForSave();

    const isValidData = data =>
      data.some(item =>
        Object.keys(item).some(
          key => key !== 'color' && item[key] && item[key].trim() !== '',
        ),
      );

    if (!isValidData(tableData)) {
      Alert.alert('', 'At least one item must have a value.');
      return;
    }

    // const value = {
    //   id,
    //   designNo,
    //   productID,
    //   SizeandQties: transformedData,
    //   RetailerID: Number(selectParty),
    //   RetailerName: selectPartyName,
    //   SalesOrderID: isEditMode
    //     ? salesOrderIdEdit
    //     : allPendingDesign.find(
    //         item => item.partyID == selectParty && item.designno == designNo,
    //       )?.salesOrderID || null,
    //   tableData,
    //   columns,
    // };

    // dispatch(
    //   addAllPacking({
    //     cartonNo: Number(cartonValue),
    //     carton: add,
    //     data: value,
    //   }),
    // );
    // setModalVisible(!modalVisible);
    // if (isEditMode) setIsEditMode(false);

    if (isEditMode) {
      const value = {
        id: id,
        designNo: designNo,
        productID: productID,
        SizeandQties: transformedData,
        RetailerID: Number(selectParty),
        RetailerName: selectPartyName,
        SalesOrderID: salesOrderIdEdit,
        tableData,
        columns,
      };
      console.log('value', value);

      dispatch(
        addAllPacking({
          cartonNo: Number(cartonValue),
          carton: add,
          data: value,
        }),
      );

      setModalVisible(!modalVisible);
      setIsEditMode(false);
    } else {
      let filteredData = allPendingDesign.find(
        item => item.partyID == selectParty && item.designno == designNo,
      );

      const value = {
        id: id,
        designNo: designNo,
        productID: productID,
        SizeandQties: transformedData,
        RetailerID: Number(selectParty),
        RetailerName: selectPartyName,
        SalesOrderID: filteredData ? filteredData?.salesOrderID : null,

        tableData,
        columns,
      };
      console.log('value', value);

      dispatch(
        addAllPacking({
          cartonNo: Number(cartonValue),
          carton: add,
          data: value,
        }),
      );
      3;
      setModalVisible(!modalVisible);
    }
  };

  const handleCancel = () => {
    setIsEditMode(false);
    setModalVisible(!modalVisible);
  };

  const backToScan = async () => {
    props.navigation.navigate('PackingHome', {scan: true});
    // setUpdateState(true);
  };

  const handleDeleteDesign = id => {
    setRemoveId(id);
    setShowDeleteModal(!showDeleteModal);
  };

  const handelDelete = () => {
    dispatch(removePacking(removeId));
    Toast.show(`Design has been deleted successfully.`, Toast.LONG, [
      'UIAlertController',
    ]);
    setRemoveId(null);
    setShowDeleteModal(false);
  };

  const handleEdit = value => {
    console.log('value------id', value);
    const existingProduct = allPacking
      .flatMap(carton => carton.Products)
      .find(product => product.id == value);

    const cartonWithProduct = allPacking.find(carton =>
      carton.Products.some(product => product.id == value),
    );

    if (existingProduct) {
      setSelectParty(String(existingProduct.RetailerID));
      setCartonValue(String(cartonWithProduct?.Carton));
      setIsEditMode(true);
      setProductID(existingProduct?.productID);
      setDesignNo(existingProduct?.designNo);
      setId(existingProduct?.id);

      setTableData(existingProduct?.tableData);
      setColumns(existingProduct?.columns);

      setModalVisible(true);
    }
  };

  const handelSaveShow = () => {
    if (!allPacking.length) {
      Toast.show('No pack added. Please add at least one carton.', Toast.LONG, {
        backgroundColor: 'blue',
      });
      // Alert.alert('Error', 'No pack added. Please add at least one carton.');
      return;
    }
    setShowSavingModal(true);
  };

  const handleCheckout = async () => {
    setShowSavingModal(false);
    setIsLoading(true);
    const CRD = await globalContext.getUCRD();
    const newData = allPacking.map(carton => ({
      ...carton,
      Products: carton.Products.map(product => {
        const {columns, tableData, designNo, RetailerName, id, ...rest} =
          product;
        return rest;
      }),
    }));

    const values = {
      PackID: isEdit ? packID : null,
      PartyID: partyDetails.partyId,
      UserID: CRD.USERID,
      Mode: partyDetails.view,
      Cartons: newData,
    };

    let req = await new _Packing().savePacking(values);

    setIsLoading(false);

    if (req) {
      dispatch(removeALlPacking());
      if (isEdit) {
        props.navigation.navigate('PackingOrderDetails');
        Toast.show(`Your packing has been updated successfully!`, Toast.LONG, [
          'UIAlertController',
        ]);
      } else {
        props.navigation.navigate('PackingPlaced');
        Toast.show(`Your packing has been successfully created!`, Toast.LONG, [
          'UIAlertController',
        ]);
      }
    } else {
      Alert.alert('Error', 'Some error found');
    }
  };

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 650,
      useNativeDriver: true,
    }).start();
  }, []);

  const showProduct = index => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShow(prev => {
      if (prev === index) {
        return -1;
      } else {
        return index;
      }
    });
  };

  useEffect(() => {
    if (allPacking) {
      setShow(allPacking.length - 1);
    }
  }, [allPacking]); // Runs whenever allPacking changes

  const renderLabel = () => {
    if (cartonValue || isFocus) {
      return (
        <Text style={[{color: 'red'}, isFocus && {color: 'blue'}]}>
          Dropdown label
        </Text>
      );
    }
    return null;
  };
  const calculateTotalQuantity = products => {
    return products?.reduce((total, product) => {
      const productTotal = product.SizeandQties.reduce(
        (sum, item) => sum + Number(item.quantity),
        0,
      );
      return total + productTotal;
    }, 0);
  };
  return (
    <_LayoutScanner title="All Orders Packing" goBack={props.navigation.goBack}>
      {iseLoading && (
        <View
          style={{
            flex: 1,
            position: 'absolute',
            left: 0,
            zIndex: 999,
            height: '100%',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.1)',
          }}>
          <ActivityIndicator size="large" color="#099fc4" />
        </View>
      )}
      <Div width="95%" height="75%" ml="auto" mr="auto">
        <Div mt={20} style={{width: '100%', flex: 1}}>
          <ScrollView>
            {allPacking?.map((el, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: '#fff',
                  padding: 10,
                  borderRadius: 12,
                  margin: 5,
                  elevation: 1,
                  width: '100%',
                }}>
                <TouchableOpacity
                  activeOpacity={0.6}
                  onPress={() => {
                    showProduct(index);
                  }}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 6,
                  }}>
                  <Text bold color="#6b7280">
                    Carton #{el.Carton}
                  </Text>

                  <Text bold color="#6b7280">
                    #Items {calculateTotalQuantity(el?.Products)}
                  </Text>

                  <Flex middle>
                    <Div mr={10}>
                      <Text bold color="#6b7280">
                        #Rows {el?.Products?.length}
                      </Text>
                    </Div>

                    {show === index ? (
                      <Entypo name="chevron-up" color={colors.grey} size={20} />
                    ) : (
                      <Entypo
                        name="chevron-down"
                        color={colors.grey}
                        size={20}
                      />
                    )}
                  </Flex>
                </TouchableOpacity>

                {show === index && (
                  <Div mt={10}>
                    {el?.Products?.map((value, id) => (
                      <Flex
                        ml={10}
                        mr={10}
                        // middle
                        key={id}
                        style={{
                          // flexDirection: 'row',
                          // justifyContent: 'space-between',
                          backgroundColor: '#fff',
                          padding: 10,
                          borderWidth: 1,
                          borderColor: '#cbd5e1',
                          borderRadius: 6,
                          // elevation: 1,
                          marginTop: 10,
                        }}>
                        <View style={{width: '60%'}}>
                          <Text bold style={{color: '#000'}}>
                            {value?.RetailerName === ''
                              ? `${
                                  partyList.find(
                                    el => el.value == value.RetailerID,
                                  )?.label
                                }`
                              : value?.RetailerName}
                          </Text>
                          <Text bold style={{color: '#000'}}>
                            {value?.designNo}
                          </Text>

                          <View style={{flexDirection: 'row'}}>
                            {value?.tableData?.map((item, ex) => (
                              <React.Fragment key={ex}>
                                <Text
                                  style={{
                                    color: '#000',
                                    textAlign: 'center',
                                    marginTop: '3%',
                                  }}>
                                  {item.color == null || item.color == ''
                                    ? 'MIX'
                                    : item.color}
                                </Text>
                                {ex < value?.tableData?.length - 1 && (
                                  <Text
                                    style={{marginTop: '3%', color: '#000'}}>
                                    ,{' '}
                                  </Text>
                                )}
                              </React.Fragment>
                            ))}
                            {value.tableData.length > 4 && (
                              <Text style={{textAlign: 'center', margin: 5}}>
                                {' '}
                              </Text>
                            )}
                          </View>
                          <View
                            style={{flexDirection: 'row', flexWrap: 'wrap'}}>
                            {value?.columns?.map((item, l) => (
                              <React.Fragment key={l}>
                                <Text
                                  style={{
                                    color: '#000',
                                    textAlign: 'center',
                                    marginTop: '2%',
                                    ...(l % 4 === 3 ? {color: 'black'} : {}),
                                  }}>
                                  {item}
                                </Text>
                                {l < value.columns.length - 1 && (
                                  <Text style={{marginTop: '2%'}}> /</Text>
                                )}
                              </React.Fragment>
                            ))}
                          </View>
                        </View>
                        <View style={{width: '30%'}}>
                          <Div ml={10}>
                            <Text style={{fontWeight: '700'}}>
                              Quantity:{' '}
                              {value.SizeandQties.reduce(
                                (sum, item) => sum + Number(item.quantity),
                                0,
                              )}
                            </Text>
                            <Text style={{fontSize: 18}}></Text>
                          </Div>
                        </View>

                        <Div ml={6} style={{width: '10%'}}>
                          <TouchableOpacity
                            onPress={() => {
                              handleEdit(value?.id);
                              setSalesOrderIdEdit(value?.SalesOrderID);
                            }}>
                            <MaterialCommunityIcons
                              name={'square-edit-outline'}
                              color={'#2196F3'}
                              size={25}
                            />
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => handleDeleteDesign(value?.id)}
                            style={{marginTop: '85%'}}>
                            <MaterialCommunityIcons
                              name={'delete'}
                              color={'#f87171'}
                              size={25}
                            />
                          </TouchableOpacity>
                        </Div>
                      </Flex>
                    ))}
                  </Div>
                )}
              </View>
            ))}
          </ScrollView>
        </Div>
      </Div>

      <View
        style={{
          flex: 1,
          paddingTop: 10,
        }}>
        <Div height="60%">
          <Container mt={0} pl="10%" pr="10%">
            {iseLoading ? (
              <ButtonViolet
                pb={16}
                pt={16}
                text="Loading..."
                // onPress={() => handelSaveShow()}
              />
            ) : (
              <ButtonViolet
                pb={16}
                pt={16}
                text="SAVE PACKING"
                onPress={() => handelSaveShow()}
              />
            )}
          </Container>
        </Div>

        <Flex height="40%" style={{}}>
          <TouchableOpacity
            onPress={backToScan}
            activeOpacity={0.7}
            style={{
              width: '33.33%',
              borderTopLeftRadius: 10,
              borderRightWidth: 1,
              borderColor: '#fff',
              backgroundColor: '#3698eb',
              height: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <MaterialCommunityIcons name="qrcode-scan" size={23} color="#fff" />
            <Text color="#fff" size={13} mt={6} bold>
              Add new Item
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              props.navigation.navigate('Dashboard');
            }}
            activeOpacity={0.7}
            style={{
              width: '33.33%',
              // borderTopEndRadius: 10,
              borderRightWidth: 1,
              borderColor: '#fff',
              backgroundColor: '#3698eb',
              height: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Feather name="save" size={23} color="#fff" />
            <Text color="#fff" size={13} mt={6} bold>
              Save Draft
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            style={{
              width: '33.33%',

              borderTopRightRadius: 10,
              backgroundColor: '#3698eb',
              height: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => {
              Alert.alert('', 'Are you sure you want to remove all packing?', [
                {
                  text: 'Cancel',
                  onPress: () => console.log('Cancel Pressed'),
                  style: 'cancel',
                },
                {
                  text: 'OK',
                  onPress: async () => {
                    dispatch(removeALlPacking());
                    props.navigation.navigate('Packing');
                  },
                },
              ]);
            }}>
            <MaterialCommunityIcons
              name="delete-sweep"
              size={28}
              color="#fff"
            />
            <Text color="#fff" size={13} mt={6} bold>
              Restart Packing
            </Text>
          </TouchableOpacity>
        </Flex>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        // visible={true}
        onRequestClose={() => {
          handleCancel();
        }}>
        <View style={styles.centeredView}>
          <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
            <View style={styles.modalView}>
              <Flex p={0} mb={6} spaceb middle>
                <Text color="#27272a" bold size={16}>
                  Design No: {designNo}
                </Text>

                <TouchableOpacity
                  onPress={() => handleCancel()}
                  style={{padding: 10}}>
                  <AntDesign name="close" size={24} color="#000" />
                </TouchableOpacity>
              </Flex>

              <Flex column mb={15} spaceb middle width="100%">
                <Div width={'100%'}>
                  <Text bold size={16} mb={6}>
                    Select Party
                  </Text>
                  <Dropdown
                    // disable={isEditMode ? true : false}
                    style={[
                      {
                        borderRadius: 6,
                        width: '100%',
                        borderWidth: 1,
                        borderColor: '#9ca3af',
                        backgroundColor: '#fff',
                        padding: 10,
                        color: 'red',
                      },
                    ]}
                    selectedTextStyle={{
                      color: '#64748b',
                      fontSize: 14,
                    }}
                    data={partyList}
                    maxHeight={300}
                    labelField="label"
                    valueField="value"
                    placeholder={'Select Party '}
                    searchPlaceholder="Search..."
                    value={selectParty}
                    onFocus={() => setIsFocus(true)}
                    onBlur={() => setIsFocus(false)}
                    onChange={item => {
                      setSelectParty(item.value);
                      setSelectPartyName(item.label);
                      setIsFocus(false);
                    }}
                    renderItem={item => {
                      return (
                        <View style={styles.item}>
                          <Text style={styles.textItem}>{item.label}</Text>
                          {item.value === cartonValue && (
                            <AntDesign
                              color="#2196F3"
                              name="Safety"
                              size={20}
                            />
                          )}
                        </View>
                      );
                    }}
                    renderLeftIcon={() => (
                      <AntDesign
                        style={{marginRight: 10}}
                        color={'#2196F3'}
                        name="user"
                        size={20}
                      />
                    )}
                  />
                </Div>
                {isEditMode ? null : (
                  <Div width={'100%'} mr="auto" mt={10}>
                    <Text bold size={16} mb={6}>
                      Select Carton
                    </Text>
                    <Dropdown
                      disable={isEditMode ? true : false}
                      style={[
                        {
                          borderRadius: 6,
                          width: '100%',
                          borderWidth: 1,
                          borderColor: isEditMode ? '#d4d4d8' : '#9ca3af',
                          backgroundColor: isEditMode ? '#d4d4d8' : '#fff',
                          padding: 10,
                          color: 'red',
                        },
                      ]}
                      selectedTextStyle={{
                        color: '#64748b',
                        fontSize: 14,
                      }}
                      // inputSearchStyle={styles.inputSearchStyle}
                      // iconStyle={styles.iconStyle}
                      data={cartonList}
                      maxHeight={300}
                      labelField="label"
                      valueField="value"
                      placeholder={'Select Carton'}
                      searchPlaceholder="Search..."
                      value={cartonValue}
                      onFocus={() => setIsFocus(true)}
                      onBlur={() => setIsFocus(false)}
                      onChange={item => {
                        setCartonValue(item.value);
                        setIsFocus(false);
                      }}
                      renderItem={item => {
                        return (
                          <View style={styles.item}>
                            <Text style={styles.textItem}>{item.label}</Text>
                            {item.value === cartonValue && (
                              <AntDesign
                                color="#2196F3"
                                name="Safety"
                                size={20}
                              />
                            )}
                          </View>
                        );
                      }}
                      renderLeftIcon={() => (
                        <Feather
                          style={{marginRight: 10}}
                          name="package"
                          size={22}
                          color="#3698eb"
                        />
                      )}
                    />
                  </Div>
                )}
              </Flex>

              <Div
                mt={10}
                style={{justifyContent: 'center', alignItems: 'center'}}>
                <ScrollView horizontal>
                  <View width={'100%'}>
                    <View style={[styles.row, styles.headerRow]}>
                      <Text style={[styles.cellx, styles.headerText]}>
                        Color
                      </Text>
                      {columns.map(size => (
                        <Text
                          key={size}
                          style={[styles.headerText, styles.cell]}>
                          {size}
                        </Text>
                      ))}
                    </View>

                    <FlatList
                      data={tableData}
                      renderItem={renderRow}
                      keyExtractor={(item, index) => index.toString()}
                    />
                    {renderTotalsRow()}
                  </View>
                </ScrollView>

                <Flex mt={40} middle spaceb width="100%">
                  <Div width="45%">
                    {isEditMode ? null : (
                      <TouchableOpacity
                        style={[styles.button]}
                        onPress={() => handleSave('plus')}>
                        <Text size={14} center color={colors.white}>
                          Add new carton
                        </Text>
                      </TouchableOpacity>
                    )}
                  </Div>

                  <Div width="45%" style={{}}>
                    <TouchableOpacity
                      style={[styles.button]}
                      onPress={() => {
                        handleSave('add');
                      }}>
                      <Text size={14} center color={colors.white}>
                        Save
                      </Text>
                    </TouchableOpacity>
                  </Div>
                </Flex>
              </Div>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        // visible={modalVisible}showDeleteModal ,setShowDeleteModal
        visible={showDeleteModal}
        onRequestClose={() => {
          setShowDeleteModal(!showDeleteModal);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text color="#000" size={16} bold center mt={10}>
              Are you Sure, you want to delete the Packing?
            </Text>
            <Flex mt={40} middle spaceb width="100%">
              <Div width="45%">
                <TouchableOpacity
                  style={{
                    borderRadius: 20,
                    // paddingHorizontal: 25,
                    paddingVertical: 12,
                    elevation: 2,
                    // backgroundColor: '#f87171',
                    backgroundColor: '#2196F3',
                  }}
                  onPress={() => setShowDeleteModal(!showDeleteModal)}>
                  <Text size={14} center color={colors.white}>
                    No
                  </Text>
                </TouchableOpacity>
              </Div>

              <Div width="45%" style={{}}>
                <TouchableOpacity
                  style={[styles.button]}
                  onPress={() => handelDelete()}>
                  <Text size={14} center color={colors.white}>
                    Yes
                  </Text>
                </TouchableOpacity>
              </Div>
            </Flex>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={showSaveModel}
        onRequestClose={() => {
          setShowSavingModal(false);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text color="#000" size={16} bold center mt={10}>
              Are you sure you want to save the packing?
            </Text>
            <Flex mt={40} middle spaceb width="100%">
              <Div width="45%">
                <TouchableOpacity
                  style={{
                    borderRadius: 20,
                    // paddingHorizontal: 25,
                    paddingVertical: 12,
                    elevation: 2,
                    // backgroundColor: '#f87171',
                    backgroundColor: '#2196F3',
                  }}
                  onPress={() => setShowSavingModal(false)}>
                  <Text size={14} center color={colors.white}>
                    No
                  </Text>
                </TouchableOpacity>
              </Div>

              <Div width="45%" style={{}}>
                <TouchableOpacity
                  style={[styles.button]}
                  onPress={() => handleCheckout()}>
                  <Text size={14} center color={colors.white}>
                    Yes
                  </Text>
                </TouchableOpacity>
              </Div>
            </Flex>
          </View>
        </View>
      </Modal>
    </_LayoutScanner>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 20,
    // paddingHorizontal: 25,
    paddingVertical: 12,
    elevation: 2,
    backgroundColor: '#2196F3',
  },
  centeredView: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    width: '95%',
    // alignItems: 'center',
    shadowColor: 'rgba(0,0,0,0.4)',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  headerRow: {
    backgroundColor: '#e9ecef',
  },
  cell: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    textAlign: 'center',
    width: 70, // Fixed width for consistent layout
  },
  cellx: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    textAlign: 'center',
    width: 120, // Fixed width for the color column
  },
  input: {
    color: '#000',
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 5,
    textAlign: 'center',
    width: 70, // Matches column width
  },
  headerText: {
    fontWeight: 'bold',
    backgroundColor: '#e9ecef',
    width: 120,
  },
  item: {
    padding: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textItem: {
    color: '#000',
    flex: 1,
    fontSize: 14,
  },
});

export default AllOrderPacking;
