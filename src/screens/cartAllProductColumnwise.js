import React, {useState, useRef, useEffect, useContext} from 'react';
import {
  StyleSheet,
  Alert,
  View,
  TextInput,
  Modal,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Global from '../utility/Global';
import * as UI from '../components/UI/UI';
import _Layout from '../components/_Layout';
import {fonts, colors, images} from '../components/Design';
import Tools from '../components/UI/Tools';
import AsyncStorage from '@react-native-async-storage/async-storage';
import _Login from '../../BAL/_Login';
import {bookNewOrder} from '../utility/Order';
import axios from 'axios';
import Toast from 'react-native-simple-toast';
import {
  BASE_URL,
  USERS_LOGIN,
  FORGOT_PASSWORD,
  BOOK_ORDER,
  STAGING_URL,
} from '@env';
import GlobalContext from '../context/GlobalContext';
import {useDispatch, useSelector} from 'react-redux';
import {
  editCart,
  removeAllItem,
  removeCart,
} from '../redux/reducerSlice/CartSlice';
import {
  addMobileNo,
  addPartyName,
  addRemarks,
} from '../redux/reducerSlice/SampleSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Dimensions} from 'react-native';
import _Order from '../../BAL/_Order';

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
  // sizeTotal: null,
};
const color = ['Red', 'Green', 'Blue', 'Yellow', 'Brown', 'Pink'];
const size = ['S', 'M', 'L', 'XL', 'XXl', 'XXXL'];

const CartsAllProducts = props => {
  const refInput = useRef();
  const refInput2 = useRef();

  const toolsRef = useRef();
  const {cartItems} = useSelector(state => state.cartsItems);
  const {partyName, mobileNo} = useSelector(state => state.count);

  const dispatch = useDispatch();
  const globalContext = useContext(GlobalContext);
  const [cartDetails, setCartDetails] = useState([]);
  const [finalCartDetails, setFinalCartDetails] = useState(
    props.route.params.catalogList,
  );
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

  // ['S','M']
  // ['Red','Green']

  const [cartCount, setCartCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0.0);
  const [modalVisible, setModalVisible] = useState(false);
  // const [mSize, setMSize] = useState('');
  // const [lSize, setlSize] = useState('');
  const [sizeDataArr, setSizeDataArr] = useState([
    {
      size: 'S',
      inputValue: '',
    },
    {
      size: 'M',
      inputValue: '',
    },
    {
      size: 'XL',
      inputValue: '',
    },
    {
      size: 'XXL',
      inputValue: '',
    },
    {
      size: 'XXXL',
      inputValue: '',
    },
  ]);
  const [dataState, setDataState] = useState();
  const [totalQuantity, setTotalQuantity] = useState(0);
  const [sizeTotal, setsizeTotal] = useState(null);
  const [cartData, setcartData] = useState([]);
  const [productId, setproductId] = useState([]);
  const [designNo, setDesignNo] = useState([]);
  const [productSize, setProductSize] = useState([]);
  const [editDta, seteditDta] = useState(-1);
  const [partyData, setPartyData] = useState();
  const [remarks, setRemarks] = useState('');
  const [sSizeView, setTotalQuantityView] = useState('');
  const [quantityValue, setquantityValue] = useState(false);
  const [partyNameSavedData, setNameSavedData] = useState('');
  const [productDetailsModal, setProductDetailsModal] =
    useState(dummyProductDetails);

  const [data, setData] = useState(dummyData);

  const productData = props.route.params?.scanData;

  useEffect(() => {
    console.log('productData=-=-=-=-=->>>>>>jj', props.route.params?.scanData);
    const productData = props.route.params?.scanData;

    const color = productData[0].colors;
    const size = productData[0].sizes;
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
        });
        setsizeTotal(item.sizeTotal);
        setTotalQuantityView(item.quantity);
        setTotalQuantity(item.quantity);
        setModalVisible(true);
      }
    });
    const userPhone = async () => {
      const userOnner1 = await AsyncStorage.getItem('userOnner');
      const partNME = JSON.parse(userOnner1);
      dispatch(addMobileNo(partNME.mobileno));
    };
    userPhone();
  }, [props.route.params?.scanData]);

  console.log('mobileNo', mobileNo);

  useEffect(() => {
    const userOnner = async () => {
      const userOnner1 = await AsyncStorage.getItem('userOnner');
      const partNME = JSON.parse(userOnner1);
      console.log('partNME', partNME);
      dispatch(addPartyName(partNME.partyName));
    };
    userOnner();
  }, []);

  // useEffect(() => {
  //   const userOnner = async () => {
  //     const userOnner1 = await AsyncStorage.getItem('userOnner');
  //     const partNME = JSON.parse(userOnner1);
  //     dispatch(addMobileNo(partNME.mobileno))
  //   };
  //   userOnner();
  // }, []);

  console.log('partyName', partyNameSavedData);
  console.log('sSizeView-=--=->>>>', sSizeView);
  console.log('totalQuantity-=--=->>>>', totalQuantity);
  console.log('quantityValue', quantityValue);
  // useEffect(() => {
  //   const arr = productData[0].colors.map((item1, idx) => ({
  //     id: idx + 1,
  //     color: item1,
  //     sizeDataArr: productData[0].sizes.map((item, idx) => ({
  //       size: item,
  //       inputValue: '',
  //       firstEntry: false,
  //       colorName: item1,
  //     })),
  //   }));
  //   console.log('gbghy=>', arr);
  //   setData(arr);
  // }, []);

  console.log('cartData-=-=->', cartData);

  useEffect(() => {
    setModalVisible(true);
  }, [productData]);

  const checkoutProcess = async () => {
    console.log('cartItems =>', cartItems.length);
    const userOnner = await AsyncStorage.getItem('userOnner');
    const result = await AsyncStorage.getItem('UCRD');
    const userOnnerP = JSON.parse(userOnner);
    const CRD = await globalContext.getUCRD();
    const qV = cartItems?.filter(el => el.quantity[0] == 0 || el.quantity == 0);
    if (cartItems.length == 0) {
      Toast.show('You need to scan the order', Toast.LONG, Toast.TOP, [
        'UIAlertController',
      ]);
    } else {
      if (qV.length > 0) {
        Toast.show(
          'Each product you need to enter some quantity to order ',
          Toast.LONG,
          Toast.TOP,
          ['UIAlertController'],
        );
        refInput.current.focus();
      } else {
        try {
          toolsRef.current.showLoader();
          const req = await bookNewOrder(
            userOnnerP?.partyID,
            CRD.USERID,
            cartItems,
            userOnnerP?.expDate,
            remarks,
          );

          if (req != false) {
            setCartDetails([]);
            dispatch(addRemarks(''));
            dispatch(removeAllItem());
            await AsyncStorage.setItem('emtyArray', JSON.stringify(true));
            toolsRef.current.hideLoader();
            props.navigation.navigate('OrderPlaced', req);
          } else {
            toolsRef.current.hideLoader();
            Alert.alert('Error', 'Some error found');
          }
        } catch (error) {
          toolsRef.current.hideLoader();
        }
      }
    }
  };

  const backToScan = async () => {
    const userOnner = await AsyncStorage.getItem('userOnner');
    props.navigation.navigate('Scan', {
      userOnner,
      cartDetails: cartDetails,
      updateState: 'ab',
      isEmthy: false,
    });
    setUpdateState(true);
  };

  useEffect(() => {
    setCartDetails(props.route.params.catalogList);
  }, []);

  useEffect(() => {
    if (props.route.params.catalogList.length !== cartDetails.length) {
      getTimes();
    }
  }, [props.route.params.catalogList]);

  const getTimes = () => {
    if (updateState === true) {
      setCartDetails(props.route.params.catalogList);
    }
  };

  const onChangeTextS = (text, index) => {
    dispatch(editCart({text: text.replace(/[^0-9]/g, ''), id: index}));

    // const values = [...cartDetails];
    // values[index]['quantity'] = text.length == 0 ? [''] : [`${text}`];
    // setCartDetails(values);
  };

  const handelRemove = id => {
    dispatch(removeCart(id));
    // setUpdateState(false);
    // const updatedArray = cartDetails.filter((obj) => obj.id !== id);
    // setCartDetails(updatedArray);
  };

  const handleSetSize = (size, value, row, column, arr) => {
    const copyData = [...data];
    console.log(
      'change==============>',
      size,
      value,
      row,
      column,
      arr,
      copyData,
    );
    const checkValueEnterOrNot = copyData.filter((item, idx) => {
      const sizeArr = [...item.sizeDataArr];
      const bool = sizeArr[column].firstEntry;
      console.log(bool);
      if (bool === true && idx === row) {
        return false;
      } else {
        return bool;
      }
    });
    if (value === '.') {
      Alert.alert('Please enter valid value');
      return;
    }
    console.log(checkValueEnterOrNot);
    if (checkValueEnterOrNot.length === 0 && value != 0) {
      // not typed first time typed
      const newCopyDataArr = copyData.map((item, row1) => {
        const newArr = [...item.sizeDataArr];
        if (row1 === row) {
          newArr[column] = {
            ...newArr[column],
            quantity: value,
            firstEntry: true,
          };
        } else {
          console.log('value232132131=-=-=-=>>????', value);
          newArr[column] = {
            ...newArr[column],
            quantity: value,
            // firstEntry:true,
          };
        }
        return {
          ...item,
          sizeDataArr: newArr,
        };
      });
      console.log('newCopyDataArr===========>', newCopyDataArr);
      setData([...newCopyDataArr]);
      calculateTotals(newCopyDataArr);
      setquantityValue(true);
    } else {
      arr[column] = {
        ...arr[column],
        quantity: value,
      };
      console.log(arr);
      copyData[row] = {
        ...copyData[row],
        sizeDataArr: arr,
      };
      console.log('gfsyfwydfyud=======>', copyData);
      setData(copyData);
      calculateTotals(copyData);
      setquantityValue(true);
    }
  };

  const calculateTotals = data => {
    console.log('data', data);
    let arrDta = null;
    let total = 0;
    console.log('data', data);
    data.forEach(item => {
      item.sizeDataArr.forEach(item => {
        let sizeTotal = arrDta?.[item.size]
          ? arrDta?.[item.size] + Number(item.quantity)
          : 0 + Number(item.quantity);
        const obj = {...arrDta, [item.size]: sizeTotal};
        arrDta = obj;
        total += item.quantity !== '' ? Number(item.quantity) : 0;
      });
    });
    setsizeTotal(arrDta);
    console.log('arr-==-=--=->>???', arrDta);
    setTotalQuantity(total);
    console.log(total);
  };

  const handleSave = () => {
    if (totalQuantity <= 0) {
      Alert.alert('Please fill any one field');
      return;
    }
    console.log('first11111---->>>>', editDta);

    if (editDta >= 0) {
      console.log('first666---->>>>');
      const newArr = [...cartData];
      newArr[editDta] = {
        ...productDetailsModal,
        data,
        quantity: totalQuantity,
        sizeTotal: sizeTotal,
      };
      setcartData(newArr);
      console.log('newArr', newArr);
      setData(dummyData);
      setProductDetailsModal(dummyProductDetails);
    } else {
      console.log('data', data);
      setcartData(prev => [
        ...prev,
        {
          ...productDetailsModal,
          data,
          quantity: totalQuantity,
          sizeTotal: sizeTotal,
        },
      ]);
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

  const handleEdit = id => {
    seteditDta(id);
    cartData.map((item, row1) => {
      console.log('item', item);
      // const newArr = [...item.sizeDataArr];
      if (row1 == id) {
        console.log('item', item);
        setData(item.data);
        setProductDetailsModal({
          size: item.size,
          color: item.color,
          designNo: item.designNo,
          quantity: item.quantity,
        });
        setsizeTotal(item.sizeTotal);
        setTotalQuantityView(item.quantity);
        setTotalQuantity(item.quantity);
        setModalVisible(true);
      }
      //   newArr[column] = {
      //     ...newArr[column],
      //     quantity: value,
      //     firstEntry: true,
      //   };
      // } else {
      //   console.log('value232132131=-=-=-=>>????', value);
      //   newArr[column] = {
      //     ...newArr[column],
      //     quantity: value,
      //     // firstEntry:true,
      //   };
      // }
      // return {
      //   ...item,
      //   sizeDataArr: newArr,
      // };
    });
  };

  console.log('cartData', cartData);

  const handleDeleteCartData = value => {
    let filterData = cartData.filter(item => item.designNo != value);
    // if (cartData.length > 1) {
    //   filterData = cartData.splice(value, 1);
    // } else {
    //   filterData = [];
    // }
    setcartData(filterData);
  };

  const handleCancel = () => {
    handleSave();
    setModalVisible(!modalVisible);
    // setquantityValue(false)
  };

  const handleCheckout = async () => {
    console.log('productData=-=-->>>>>', productData);
    const userOnner = await AsyncStorage.getItem('userOnner');
    const userOnnerP = JSON.parse(userOnner);
    const CRD = await globalContext.getUCRD();
    const data = cartData.map((item1, idx1) => {
      let list = [];
      item1.data.forEach((item2, idx2) => {
        list = [...list, ...item2.sizeDataArr];
      });
      // console.log(list);
      return {
        productID: productId[idx1].did,
        designNo: designNo[idx1].designNo,
        sizeandQties: list,
      };
    });
    const updateData = {
      PartyID: userOnnerP?.partyID,
      UserID: CRD.USERID,
      ExpectedDate: userOnnerP?.expDate,
      Remarks: remarks,
      SOId: null,
      products: data,
    };

    console.log('updateData-=-=--=->>>>>', updateData);
    if (cartData.length == 0) {
      Toast.show('You need to scan the order', Toast.LONG, Toast.TOP, [
        'UIAlertController',
      ]);
    } else {
      try {
        toolsRef.current.showLoader();
        let req = await new _Order().bookOrder(updateData);

        if (req != false) {
          setCartDetails([]);
          setRemarks('');
          setcartData([]);
          // dispatch(removeAllItem());
          // await AsyncStorage.setItem('emtyArray', JSON.stringify(true));
          toolsRef.current.hideLoader();
          props.navigation.navigate('OrderPlaced', req);
        } else {
          toolsRef.current.hideLoader();
          Alert.alert('Error', 'Some error found');
          setCartDetails([]);
          setRemarks('');
          setcartData([]);
          props.navigation.navigate('CreateNewOrder');
        }
      } catch (error) {
        toolsRef.current.hideLoader();
      }
    }
    // const req = await bookNewOrder(updateData);
    // let req = await new _Order().bookOrder(updateData);
    console.log(updateData, '=-=-=-=->>>');
  };

  // console.log('data', data);

  return (
    <_Layout
      tools={<Tools ref={toolsRef} />}
      cartCount={cartCount}
      title="All Cart Details "
      {...props}>
      <View style={styles.container}>
        <UI.Flex style={{padding: 6}}>
          <UI.Text style={{fontWeight: 'bold'}}>Party Name: </UI.Text>
          <UI.Text> {partyName}</UI.Text>
        </UI.Flex>
        <View style={{padding: 8, flexDirection: 'row'}}>
          <UI.Text style={{fontWeight: 'bold', marginTop: '2%'}}>
            Remarks:
          </UI.Text>
          <TextInput
            editable
            // onChange={}
            multiline={true}
            numberOfLines={2}
            onChangeText={text => setRemarks(text)}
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
            {/* <View
              style={{
                textAlign: 'center',
                margin: 4,
                paddingHorizontal: 2,
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
               <UI.Text style={{ fontWeight: "bold", fontSize: 14 }}>Product ID</UI.Text>
              <UI.Text style={{ fontWeight: "bold" ,fontSize:14 }}>Design No</UI.Text> 
              <UI.Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 12,
                  textAlign: 'left',
                  width: '20%',
                }}>
                Design No.
              </UI.Text>
              
              <UI.Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 12,
                  textAlign: 'center',
                  width: '10%',
                  marginLeft: '18%',
                }}>
                Color
              </UI.Text>
              <UI.Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 12,
                  textAlign: 'center',
                  width: '14%',
                  marginLeft: '5%',
                }}>
                Size
              </UI.Text>
              <UI.Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 12,
                  textAlign: 'center',
                  width: '15%',
                  marginRight: '5%',
                }}>
                Quantity
              </UI.Text>
              <UI.Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 12,
                  width: '5%',
                }}></UI.Text>
            </View> */}
            {data.length > 0 ? (
              <View>
                <ScrollView>
                  {cartData?.map((value, id) => (
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        backgroundColor: '#fff',
                        padding: 10,
                        borderRadius: 12,
                        margin: 5,
                      }}>
                      {console.log('value', value)}
                      <View style={{flex: 5}}>
                        <UI.Text style={{}}>{value?.designNo}</UI.Text>
                        <View style={{flexDirection: 'row'}}>
                          {value?.data?.map(
                            (item, index) =>
                              index < 4 && (
                                <React.Fragment key={index}>
                                  <UI.Text
                                    style={{
                                      textAlign: 'center',
                                      marginTop: '3%',
                                    }}>
                                    {item.color ? item.color : 'MIX'}
                                  </UI.Text>
                                  {index < value?.data?.length - 1 && (
                                    <UI.Text style={{marginTop: '3%'}}>
                                      ,
                                    </UI.Text>
                                  )}
                                </React.Fragment>
                              ),
                          )}
                          {value.data.length > 4 && (
                            <UI.Text
                              style={{
                                textAlign: 'center',
                                margin: 5,
                              }}></UI.Text>
                          )}
                        </View>
                        <View style={{flexDirection: 'row'}}>
                          {value?.size?.map((item, index) => (
                            <React.Fragment key={index}>
                              <UI.Text
                                style={{
                                  textAlign: 'center',
                                  marginTop: '2%',
                                }}>
                                {item}
                              </UI.Text>
                              {index < value.size.length - 1 && (
                                <UI.Text style={{marginTop: '2%'}}> /</UI.Text>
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
                          <UI.Text style={{fontWeight: '700'}}>
                            Quantity
                          </UI.Text>
                          <UI.Text style={{fontSize: 18, marginTop: '5%'}}>
                            {value.quantity}
                          </UI.Text>
                        </View>
                      </View>

                      <View style={{flex: 0.6}}>
                        <TouchableOpacity onPress={() => handleEdit(id)}>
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
            {/* <View style={{maxHeight: '80%', marginVertical: 4}}>
              <KeyboardAwareScrollView keyboardShouldPersistTaps="always">
                {cartItems.map((el, index) => (
                  <View
                    key={el.id}
                    style={{
                      margin: 3,
                      paddingHorizontal: 6,
                      paddingVertical: 8,
                      borderRadius: 6,
                      backgroundColor:
                        el?.quantity[0] === '' ||
                        el?.quantity[0] == 0 ||
                        el.quantity[0] !== el.quantity[0].replace(/[^0-9]/g, '')
                          ? '#fef2f2'
                          : '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}>
                  
                    <UI.Text
                      style={{
                        fontSize: 12,
                        textAlign: 'left',
                        width: '30%',
                      }}>
                      {el?.designNo} - {el?.name}
                    </UI.Text>
                    
                    <UI.Text
                      style={{
                        fontSize: 12,
                        textAlign: 'center',
                        width: '20%',
                      }}>
                      {el?.sizes}
                    </UI.Text>
                    <UI.Text
                      style={{
                        fontSize: 12,
                        textAlign: 'center',
                        width: '15%',
                      }}>
                      {el?.mrp}
                    </UI.Text>
                    <UI.Flex
                      style={{
                        width: '20%',
                        textAlign: 'center',
                      }}>
                      <TextInput
                        ref={
                          el?.quantity[0] === '' || el?.quantity[0] == 0
                            ? refInput
                            : null
                        }
                        editable
                        maxLength={6}
                        numberOfLines={1}
                        // onChange={}
                        autoFocus={true}
                        keyboardType="number-pad"
                        onChangeText={(text) => onChangeTextS(text, index)}
                        value={el?.quantity[0]}
                        style={{
                          padding: 1,
                          width: '100%',
                          borderRadius: 4,
                          height: 25,
                          // marginRight: 6,
                          borderWidth: 1,

                          borderColor:
                            el?.quantity[0] === '' ||
                            el?.quantity[0] == 0 ||
                            el.quantity[0] !==
                              el.quantity[0].replace(/[^0-9]/g, '')
                              ? 'red'
                              : '#e2e8f0',
                          color: '#000',
                        }}
                      />
                    </UI.Flex>
                    <UI.Text
                      onPress={() => handelRemove(index)}
                      style={{fontSize: 20, width: '5%', color: 'red'}}>
                      X
                    </UI.Text>
                  </View>
                ))}
              </KeyboardAwareScrollView>
            </View> */}

            {/* {cartDetails.length !== 0 && (
              <View
                style={{
                  margin: 1,
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <UI.Text style={{fontWeight: 'bold'}}></UI.Text>
                <UI.Text style={{fontWeight: 'bold'}}>TOTAL</UI.Text>
                <UI.Text style={{fontWeight: 'bold', paddingRight: 20}}>
                  {cartDetails?.reduce(
                    (acc, obj) => acc + Number(obj?.quantity),
                    0,
                  )}
                </UI.Text>
              </View>
            )} */}
          </View>
        </View>
        {/* </KeyboardAwareScrollView> */}

        <View style={styles.buttonContainer}>
          <UI.Container pl="10%" pr={10} mt={20} mb={10}>
            <UI.ButtonViolet
              text="PROCEED TO CHECKOUT"
              onPress={() => handleCheckout()}
            />
          </UI.Container>
          <UI.Container pl="20%" pr="10%" mt={4} mb={10}>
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
            {/* <View style={{alignSelf: 'flex-end'}}>
              <TouchableOpacity onPress={() => setModalVisible(!modalVisible)}>
                <MaterialCommunityIcons
                  name={'close-circle'}
                  color={'#000000'}
                  size={25}
                />
              </TouchableOpacity>
            </View> */}
            <View style={{alignSelf: 'flex-start'}}>
              {/* <UI.Text style={{fontSize: 16}}>
                Product ID: {productData[0].productID}
              </UI.Text> */}
              <UI.Text style={{fontSize: 16}}>
                Design no: {productDetailsModal.designNo}
              </UI.Text>
              {/* <UI.Text style={{fontSize: 18}}>Total amount: 1000</UI.Text> */}
            </View>
            <ScrollView horizontal style={{marginTop: '6%'}}>
              <View>
                <View style={styles.headerRow}>
                  <UI.Text style={[styles.headerCell, {width: 100}]}>
                    Color
                  </UI.Text>
                  {productDetailsModal.size?.map(item => {
                    return <UI.Text style={styles.headerCell}>{item}</UI.Text>;
                  })}
                </View>
                <ScrollView style={styles.dataContainer}>
                  {data?.map((item, row) => (
                    <View style={styles.row} key={item.id}>
                      {item.color === ' ' ? (
                        <UI.Text
                          style={[
                            styles.cell,
                            {width: 100, color: '#000', fontSize: 18},
                          ]}>
                          MIX
                        </UI.Text>
                      ) : (
                        <UI.Text style={[styles.cell, {width: 100}]}>
                          {item.color}
                        </UI.Text>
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
                    <UI.Text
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
                    </UI.Text>
                    {productDetailsModal.size.map((item, row) => (
                      <UI.Text
                        style={[
                          styles.input,
                          {
                            width: 50,
                            fontWeight: '700',
                            backgroundColor: '#f1f1f1',
                          },
                        ]}>
                        {sizeTotal?.[item]}
                      </UI.Text>
                    ))}
                  </View>
                </ScrollView>
              </View>
            </ScrollView>
            {/* {cartData.map((item, id) => ( */}
            <View>
              <UI.Text style={{fontSize: 16, fontWeight: '700'}}>
                Total Quantity: {totalQuantity}
              </UI.Text>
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
                <UI.Text style={styles.textStyle}>Save</UI.Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.buttonClose, {marginLeft: '10%'}]}
                onPress={() => handleCancel()}>
                <UI.Text style={styles.textStyle}>Cancel</UI.Text>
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
    paddingTop: '3%',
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

export default CartsAllProducts;
