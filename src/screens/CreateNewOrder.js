import React, {useState, useEffect, useRef, useContext} from 'react';
import {
  View,
  Text,
  Alert,
  StyleSheet,
  ActivityIndicator,
  Platform,
  Keyboard,
  FlatList,
  TextInput,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Global from '../utility/Global';
import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import {fonts, colors} from '../components/Design';
import {Date as DateUtility, General as Utility} from '../utility/Utility';
import {TouchableOpacity} from 'react-native-gesture-handler';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Tools from '../components/UI/Tools';
import AutoCompleate from '../components/UI/AutoCompleate';
import {bookNewOrder} from '../utility/Order';
import _Party from '../../BAL/_Party';
import _Order from '../../BAL/_Order';
import AddPartyModal from '../components/Party/AddPartyModal';
import GlobalContext from '../context/GlobalContext';
import {useDispatch, useSelector} from 'react-redux';
import {useRoute} from '@react-navigation/native';
import {addMobileNo, addPartyName} from '../redux/reducerSlice/SampleSlice';
import {Dropdown} from 'react-native-element-dropdown';

import {addToCart} from '../redux/reducerSlice/NewCartSlice';
import {removeFromCart} from '../redux/reducerSlice/NewCartSlice';


let RESPONSE_ID = 0;

const CreateNewOrder = props => {
  const route = useRoute();

  const dispatch = useDispatch();
  const { cartItems } = useSelector(state => state.cart);
  console.log('cartItems', cartItems)
  // const {cartItems} = useSelector(state => state.cartsItems);
  const action = useRef(new _Party()).current;
  // const Order = useRef(new Order()).current;
  const toolsRef = useRef();
  const globalContext = useContext(GlobalContext);
  const [isEmthy, setIsEmthy] = useState(true);
  const [cartCount, setCartCount] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showPartyModal, setShowPartyModal] = useState(false);
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [expDate, setExpDate] = useState(DateUtility.getTodayString());
  const [partyName, setPartyName] = useState('');
  const [seasonName, setSeasonName] = useState('');
  const [fairName, setFairName] = useState('');

  const [partyID, setPartyID] = useState(null);
  const [seasonID, setSeasonID] = useState(null);
  const [fairID, setFairID] = useState(null);

  const [mobileNo, setmobileNo] = useState(null);
  const [partyList, setPartyList] = useState([]);
  //const [seasonList, setSeasonList] = useState([]);

  const seasonList = [
    {id: 1, productName: 'SONA SWASTIK'},
    {id: 2, productName: 'BASKATHI 26KG'},
    {id: 3, productName: 'BASKATHI 10KG'},
    {id: 4, productName: 'BASKATHI SKG'},
    {id: 5, productName: 'SWASTIKUSNA'},
    {id: 6, productName: 'STEAM BPT'},
    {id: 7, productName: 'REJECTION SOKGS'},
    {id: 8, productName: 'BOILED BPT 26KG'},
    {id: 9, productName: 'JEERA SWASTIK'},
    {id: 10, productName: 'GOBINDOBHOG'},
    {id: 11, productName: 'SONAM ATAB'},
    {id: 12, productName: 'DUBAR RAJA RANI'},
    {id: 13, productName: 'ATAB SA'},
    {id: 14, productName: 'BROKEN ATAB'},
    {id: 15, productName: 'NP RATNA'},
    {id: 16, productName: 'STEAM SWARNA'},
    {id: 17, productName: 'RED RATNA'},
    {id: 18, productName: 'SWASTIK ATAB YELLOW 1 NO.'},
    {id: 19, productName: 'SONA SWASTIK 10KG'},
    {id: 20, productName: 'JEERA SWASTIK 10 KG'},
    {id: 21, productName: 'JEERA KATHI'},
    {id: 22, productName: 'RATNA 26KG'},
    {id: 23, productName: 'PARIMAL ATAB BLUE'},
    {id: 24, productName: 'ATAB RAJAJI'},
    {id: 25, productName: 'NEW SWASTIK USNA CHAP'},
    {id: 26, productName: 'USNA ORIBA'},
    {id: 27, productName: 'MINIKIT 26KG'},
    {id: 28, productName: 'MINIKIT 10KG'},
    {id: 29, productName: 'MINIKIT 5KG'},
    {id: 30, productName: 'DESI MINIKIT 26KG'},
  ];

  const [fairList, setFairList] = useState([]);

  const [partyLoading, setPartyLoading] = useState(false);
  const [seasonLoading, setSeasonLoading] = useState(false);
  const [fairLoading, setFairLoading] = useState(false);

  const [totalPrice, setTotalPrice] = useState(0.0);
  const [btnLoading, setBtnLoading] = useState(false);
  const [isCustomer, setIsCustomer] = useState(false);
  console.log('isCustomer', isCustomer);
  const [isPartyListVisible, setIsPartyListVisible] = useState(false);
  const [isSeasonVisible, setIsSeasonVisible] = useState(false);
  const [isFairVisible, setIsFairVisible] = useState(false);

  const {cartAllDetails, remarkData} = useSelector(state => state.count);
  const [search, setSearch] = useState('');
  // useEffect(() => {
  //   const focused = props.navigation.addListener('focus', async () => {
  //     if (cartAllDetails?.length == 0 || cartAllDetails == null) {
  //       await dispatch(addPartyName(null));
  //     } else {
  //       props.navigation.navigate('CartsAllProducts');
  //     }
  //   });
  //   return () => {
  //     focused();
  //   };
  // }, [cartAllDetails]);

  useEffect(() => {
    const focused = props.navigation.addListener('focus', async () => {
      let count = globalContext.getCartCount();
      const response = globalContext.getSelectedCatalogueList();
      let totalPrice = 0.0;
      if (response.length > 0) {
        totalPrice = Utility.updateAmount(response);
      }
      const CRD = await globalContext.getUCRD();
      console.log('CRD', CRD);
      if (CRD.ISCUSTOMER == true) {
        setPartyID(CRD.USERID == undefined ? null : CRD.USERID);
        setIsCustomer(true); //change in this line
        setCartCount(count);
        setPartyName(CRD?.NAME);
        setTotalPrice(totalPrice);
      } else {
        setCartCount(count);
        setTotalPrice(totalPrice);
      }
    });

    const blur = props.navigation.addListener('blur', () => {
      setCartCount(0);
      setShowModal(false);
      setIsDatePickerVisible(false);
      setExpDate(DateUtility.getTodayString());
      setPartyName('');
      setPartyID(null);
      setPartyList([]);
      setTotalPrice(0.0);
    });

    return () => {
      focused();
      blur();
    };
  }, []);

  const showDatePicker = () => {
    setIsDatePickerVisible(true);
  };

  const hideDatePicker = () => {
    setIsDatePickerVisible(false);
  };

  const hidePartyModal = (id, name) => {
    if (id !== undefined) {
      setShowPartyModal(false);
      // setPartyName(name);
      // setPartyID(id);
    } else {
      setShowPartyModal(false);
    }
  };

  const showPartyModals = () => {
    setShowPartyModal(true);
  };

  const handleConfirm = date => {
    setExpDate(DateUtility.getTodayStringBydate(date));
    setIsDatePickerVisible(false);
  };

  const searchParty = async (search, ID) => {
    setPartyList([]);
    setPartyID(null);
    setPartyName(search);
    setIsPartyListVisible(false);
    setPartyLoading(true);

    if (search !== '') {
      const response = await action.searchParty(search);

      if (response !== false && ID === RESPONSE_ID && response.length > 0) {
        setPartyList(response);
        setIsPartyListVisible(true);
      }
      setPartyLoading(false);
      //  else if (response == false) {
      //   Alert.alert('', 'No record found');
      //   setPartyLoading(false);
      // } else if (response.length === 0) {
      //   Alert.alert('', 'No record found');
      //   setPartyLoading(false);
      // }
    } else {
      setPartyLoading(false);
    }
  };
  const filteredList = seasonList.filter(item =>
    item.productName.toLowerCase().includes(search.toLowerCase()),
  );

  // const getCartQuantity = itemId => {
  //   const found = cartItems.find(c => c.id === itemId);
  //   return found ? found.quantity : 0;
  // };

  const getCartQuantity = id => {
  const item = cartItems.find(i => i.id === id);
  return item ? item.quantity : 0;
};

  const handleAddToCart = item => {
    dispatch(addToCart(item));
    // props.navigation.navigate('CartsAllProducts');
  };
  const loadSeasonList = async ID => {
    setSeasonList([]);
    setSeasonLoading(true);

    try {
      const response = await action.getAllSeasons();

      if (response && ID === RESPONSE_ID && response.length > 0) {
        const allSeasons = response.map(item => ({
          id: item.id,
          name: item.seasonName,
        }));
        setSeasonList(allSeasons);
      }
    } catch (err) {
      console.error('Component search error:', err);
    } finally {
      setSeasonLoading(false);
    }
  };

  const loadFairList = async ID => {
    setFairList([]);
    setFairLoading(true);

    try {
      const response = await action.getAllFairs();
      console.log('Raw API response:', response);

      if (response && ID === RESPONSE_ID && response.length > 0) {
        const allFairs = response.map(fair => ({
          id: fair.id,
          name: fair.fairName,
        }));
        setFairList(allFairs);
      }
    } catch (err) {
      console.error('Component search error:', err);
    } finally {
      setFairLoading(false);
    }
  };

  useEffect(() => {
    RESPONSE_ID += 1;
    loadFairList(RESPONSE_ID);
    loadSeasonList(RESPONSE_ID);
  }, []);

  const placedOrder = async () => {
    try {
      toolsRef.current.showLoader();
      setBtnLoading(true);
      const CRD = await globalContext.getUCRD();
      const catList = getSelectedCatalogueList();
      const expDate = CRD.ISCUSTOMER === true ? null : expDate;
      const req = await bookNewOrder(partyID, CRD.USERID, catList, expDate);

      if (req !== false) {
        emptyCart();
        toolsRef.current.hideLoader();
        setBtnLoading(false);
        props.navigation.navigate('OrderPlaced');
      } else {
        toolsRef.current.hideLoader();
        Alert.alert('Error', 'Some error found');
      }
      toolsRef.current.hideLoader();
      setBtnLoading(false);
    } catch (ex) {
      toolsRef.current.hideLoader();
      setBtnLoading(false);
      Alert.alert('Error', 'Some error found');
    }
  };

  useEffect(() => {}, [mobileNo]);

  // useEffect(() => {
  //   if (cartItems.length !== 0) {
  //     props.navigation.navigate('CartsAllProducts', {
  //       catalogList: [],
  //       updateState: true,
  //       updateS: '',
  //     });
  //   }
  // }, [route?.params]);

  const handlePartyDetails = async () => {};

  return (
    <_Layout
      tools={<Tools ref={toolsRef} />}
      title="Create New Order"
      cartCount={cartCount}
      {...props}>
      <UI.Container pt={15} style={{flex: 1}}>
        <UI.Flex spaceb column style={{flex: 1}}>
          <UI.Div
            width="100%"
            mb={15}
            bg="#fff"
            p={15}
            o={10}
            style={style.container}>
            {isCustomer === false ? (
              <>
                <ActivityIndicator
                  size={10}
                  style={[
                    style.partyLoading,
                    partyLoading !== true ? {opacity: 0} : null,
                  ]}
                  color={colors.violet}
                />
                <UI.InputBlue
                  placeholder="Party Name"
                  icontype="a"
                  icon="user"
                  value={partyName}
                  onFocus={() => {
                    setIsSeasonVisible(false);
                    setIsFairVisible(false);
                  }}
                  onChangeText={value => {
                    RESPONSE_ID = RESPONSE_ID + 1;
                    searchParty(value, RESPONSE_ID);
                    setIsSeasonVisible(false);
                    setIsFairVisible(false);
                  }}
                />
                <UI.Div ml="auto" mt={-32} mb={5}>
                  <TouchableOpacity
                    style={style.btnAddNew}
                    activeOpacity={0.8}
                    onPress={() => {
                      showPartyModals();
                    }}>
                    <UI.Text color="#fff" size={14}>
                      <AntDesign name="pluscircleo" size={10} color="#fff" />{' '}
                      Add new
                    </UI.Text>
                  </TouchableOpacity>
                </UI.Div>
                <AutoCompleate
                  style={style.autoCompleate}
                  isVisible={isPartyListVisible}
                  data={partyList}
                  item={item => {
                    return (
                      <TouchableOpacity
                        style={{padding: 10}}
                        onPress={() => {
                          Keyboard.dismiss();
                          setIsPartyListVisible(false);
                          setPartyName(item.name);
                          setPartyID(item.id);
                          setmobileNo(item.mobile);
                          // console.log('Selected Party from create:', item);
                        }}>
                        <UI.Text
                          size={14}
                          font={fonts.mm}
                          color={colors.violet}>
                          {item.name}
                        </UI.Text>
                      </TouchableOpacity>
                    );
                  }}
                />
              </>
            ) : null}

            {isCustomer === true ? (
              <>
                <UI.Text mb={-10} color={colors.blue} font={fonts.mb} size={12}>
                  Select Expected Delivery Date
                </UI.Text>
                <UI.InputBlueText
                  styles={{marginTop: 15, marginBottom: 30}}
                  placeholder="Party Name"
                  icontype="a"
                  icon="calendar"
                  value={expDate}
                  onPress={() => {
                    setIsDatePickerVisible(true);
                  }}
                />
              </>
            ) : (
              <UI.InputBlueText
                styles={{marginTop: 15, marginBottom: 5}}
                placeholder="Party Name"
                icontype="a"
                icon="calendar"
                value={expDate}
                onPress={() => {
                  setIsDatePickerVisible(true);
                }}
              />
            )}

            {/* /// New season name/// New season name */}

            {/* /// New fair name/// New fair name */}
            {/* {isCustomer === false ? (
              <>
              
                <UI.InputDropdown2
                  styles={{marginBottom: 5}}
                  placeholder="Select Fair"
                  icon="enviroment"
                  icontype="b"
                  value={fairName}
                  isOpen={isFairVisible}
                  data={fairList}
                 
                  onToggle={() => {
                    Keyboard.dismiss();
                    setIsSeasonVisible(false);
                    setIsPartyListVisible(false);
                    setIsFairVisible(prev => !prev);
                  }}
                  onSelect={fair => {
                    console.log('Fair selected:', fair);
                    Keyboard.dismiss();
                    setIsFairVisible(false);

                    if (fair === null) {
                      setFairID(null);
                      setFairName('');
                    } else {
                      setFairID(fair.id);
                      setFairName(fair.name);
                    }
                  }}
                
                  mb={10}
                />
              </>
            ) : null} */}
          </UI.Div>
          {isCustomer === false ? (
            <View style={{flex: 1, backgroundColor: '#fff', padding: 10, borderRadius:12}}>
              {/* Search Bar */}
              <TextInput
                placeholder="Search products..."
                value={search}
                onChangeText={setSearch}
                style={{
                  backgroundColor: '#f1f1f1',
                  padding: 12,
                  borderRadius: 24,
                  borderWidth: 1,
                  borderColor: '#ffffffff',
                  marginBottom: 12,
                }}
              />

              {/* Product List */}
              <FlatList
                data={filteredList}
                keyExtractor={item => item.id.toString()}
                style={{maxHeight: 278}}
                renderItem={({item}) => {
                  const qty = getCartQuantity(item.id);
                  return (
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingVertical: 6,
                        paddingHorizontal: 12,
                        backgroundColor: '#f1f1f1',
                        borderRadius: 10,
                        marginBottom: 10,
                        shadowColor: '#000',
                        shadowOpacity: 0.05,
                        shadowRadius: 5,
                        elevation: 2,
                      }}>
                      <Text style={{fontSize: 16, color: '#333', flex: 1}}>
                        {item.productName}
                      </Text>

                      {qty > 0 ? (
                        // Counter UI
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            backgroundColor: '#f1cf26',
                            borderRadius: 6,
                            paddingVertical: 4,
                            paddingHorizontal: 10,
                          }}>
                          <TouchableOpacity
                            onPress={() => dispatch(removeFromCart(item))}>
                            <Text style={{color: '#fff', fontSize: 18}}>-</Text>
                          </TouchableOpacity>

                          <Text
                            style={{
                              color: '#fff',
                              fontSize: 16,
                              marginHorizontal: 8,
                            }}>
                            {qty}
                          </Text>

                          <TouchableOpacity
                            onPress={() => dispatch(addToCart(item))}>
                            <Text style={{color: '#fff', fontSize: 18}}>+</Text>
                          </TouchableOpacity>
                        </View>
                      ) : (
                        // Add Button
                        <TouchableOpacity
                          onPress={() => dispatch(addToCart(item))}
                          style={{
                            backgroundColor: '#f1cf26',
                            borderRadius: 6,
                            paddingVertical: 6,
                            paddingHorizontal: 16,
                          }}>
                          <Text style={{color: '#fff', fontSize: 16}}>Add</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  );
                }}
              />
            </View>
          ) : null}
          <UI.Div mb={10}>
            <UI.ButtonViolet
              loading={btnLoading}
              text="Submit"
              onPress={async () => {
                if (partyID != null) {
                  props.navigation.navigate('Scan', {
                    partyID,
                    expDate,
                    seasonID,
                    fairID,
                  });
                  dispatch(addPartyName(partyName));
                  // dispatch(addMobileNo(mobileNo));
                  await AsyncStorage.setItem(
                    'userOnner',
                    JSON.stringify({
                      partyID: partyID,
                      expDate: expDate,
                      partyName: partyName,
                      mobile: mobileNo,
                      seasonID: seasonID,
                      fairID: fairID,
                    }),
                  );
                  setSeasonName('');
                  setSeasonID(null);
                  setFairName('');
                  setFairID(null);
                } else {
                  Alert.alert('', 'Please select your party name!');
                }
              }}
            />
          </UI.Div>
        </UI.Flex>
      </UI.Container>

      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        date={DateUtility.parseDate(expDate)}
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
        minimumDate={DateUtility.getToday()}
        onHideAfterConfirm={hideDatePicker}
      />
      <AddPartyModal
        hideModal={hidePartyModal}
        showModal={showPartyModal}
        date={expDate}
        navigation={props.navigation}
      />
    </_Layout>
  );
};

const style = StyleSheet.create({
  container: {
    elevation: 2,
  },
  btnAddNew: {
    backgroundColor: '#f1cf26',
    paddingHorizontal: 20,
    paddingVertical: 4,
    bottom: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    position: 'relative',
    zIndex: 99,
  },
  partyLoading: {
    position: 'absolute',
    left: 32,
    top: 30,
    zIndex: 9,
  },
  seasonLoading: {
    position: 'absolute',
    left: 32,
    top: 30,
    zIndex: 9,
  },
  fairLoading: {
    position: 'absolute',
    left: 32,
    top: 30,
    zIndex: 9,
  },
  autoCompleate: {
    backgroundColor: '#fff',
    marginTop: 0,
    marginBottom: 0,
    maxHeight: 200,
    elevation: 3,
  },
  rowContainer: {
    padding: 10,
    // marginVertical:20
  },
});

export default CreateNewOrder;
