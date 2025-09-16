import React, {
  cloneElement,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import Tools from '../components/UI/Tools';
import GlobalContext from '../context/GlobalContext';
import {Date as DateUtility, General as Utility} from '../utility/Utility';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Animated,
  Dimensions,
  Keyboard,
} from 'react-native';
import AutoCompleate from '../components/UI/AutoCompleate';
import {fonts, colors} from '../components/Design';
import _Party from '../../BAL/_Party';
import {addPartyName} from '../redux/reducerSlice/SampleSlice';
import {useDispatch, useSelector} from 'react-redux';
import {
  addEditPacking,
  addPartyDetails,
  isEditModeOrNot,
  removeALlPacking,
} from '../redux/reducerSlice/PackingSlice';

let RESPONSE_ID = 0;

const priorityList = ['Party View', 'Distributor View'];
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const Packing = props => {
  const debounceTimer = useRef(null);
  const dispatch = useDispatch();
  const globalContext = useContext(GlobalContext);
  const toolsRef = useRef();
  const action = useRef(new _Party()).current;
  const {partyDetails, isEdit, allPacking} = useSelector(
    state => state.packing,
  );

  const [cartCount, setCartCount] = useState(0);
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [expDate, setExpDate] = useState(DateUtility.getTodayString());
  const [btnLoading, setBtnLoading] = useState(false);
  const [isCustomer, setIsCustomer] = useState(false);
  const [partyName, setPartyName] = useState('');
  const [partyID, setPartyID] = useState(null);
  const [mobileNo, setMobileNo] = useState(null);
  const [partyList, setPartyList] = useState([]);
  const [partyLoading, setPartyLoading] = useState(false);
  const [isPartyListVisible, setIsPartyListVisible] = useState(false);
  const [showDropDownList, setShowDropDownList] = useState(false);
  const [view, setView] = useState('Party View');
  const buttonWidth = Dimensions.get('window').width * 0.3; // Assuming each button is 30% of screen width
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const focused = props.navigation.addListener('focus', async () => {
      let count = globalContext.getCartCount();
      setView('Party View');
      setPartyList([]);
      animatedValue.setValue(0);
      dispatch(
        isEditModeOrNot({
          packID: null,
          isEdit: false,
        }),
      );
      if (isEdit) {
        dispatch(removeALlPacking());
      } else {
        if (allPacking?.length > 0) {
          props.navigation.navigate('AllOrderPacking', {
            updateState: true,
            scanData: {openModal: false},
          });
        }
      }

      setPartyName('');
      setPartyID(null);
      setMobileNo('');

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
  }, [allPacking]);

  const handleTextChange = value => {
    setPartyName(value);
    RESPONSE_ID += 1;

    // Clear the previous timer if input changes
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Set a new timer
    debounceTimer.current = setTimeout(() => {
      searchParty(value, RESPONSE_ID);
    }, 500); // 500ms ka delay
  };

  const searchParty = async (value, ID) => {
    setPartyList([]);
    setPartyID(null);
    // setPartyName(value);
    setIsPartyListVisible(false);
    setPartyLoading(true);

    if (value?.trim()?.length > 1) {
      const response = await action.searchParty(value);

      if (response !== false && ID === RESPONSE_ID && response.length > 0) {
        setPartyList(response);
        setIsPartyListVisible(true);
      } else {
        setIsPartyListVisible(true);
      }
      setPartyLoading(false);
    } else {
      setIsPartyListVisible(false);
      setPartyLoading(false);
    }
  };

  const hideDatePicker = () => {
    setIsDatePickerVisible(false);
  };

  const animateBackground = selectedPriority => {
    setView(selectedPriority);
    const index = priorityList.indexOf(selectedPriority);

    Animated.timing(animatedValue, {
      toValue: index * buttonWidth,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  return (
    <_Layout
      tools={<Tools ref={toolsRef} />}
      title="Packing"
      {...props}
      cartCount={cartCount}>
      <UI.Container pt={10} style={{flex: 1, width: '100%'}}>
        <UI.Flex spaceb column style={{flex: 1}}>
          <UI.Div
            mt={20}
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
                  placeholder="Party Name "
                  icontype="a"
                  icon="user"
                  value={partyName}
                  onChangeText={value => handleTextChange(value)}
                />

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
                          setMobileNo(item.mobile);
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

            {/* {isCustomer === true ? (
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
                styles={{marginTop: 25}}
                placeholder="Party Name"
                icontype="a"
                icon="calendar"
                value={expDate}
                onPress={() => {
                  setIsDatePickerVisible(true);
                }}
              />
            )} */}

            <UI.Div mt={20}>
              <UI.Flex
                spacea
                middle
                p={8}
                width="100%"
                br={10}
                pl={10}
                pr={10}
                bg={'#eff6ff'}
                bc={'blue'}
                style={{
                  borderRadius: 8,
                  elevation: 0,
                }}>
                <Animated.View
                  style={{
                    // borderWidth: 1,
                    position: 'absolute',
                    height: 40,
                    left: view == 'Party View' ? 10 : 30,
                    width: '50%',
                    backgroundColor: '#099fc4', // Your desired color
                    borderRadius: 6,
                    transform: [{translateX: animatedValue}],
                  }}
                />

                {priorityList.map((el, index) => (
                  <AnimatedTouchable
                    key={index}
                    onPress={() => animateBackground(el)}
                    style={{
                      // borderWidth: 1,
                      width: '50%',
                      height: 40,

                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <UI.Text
                      cp
                      size={12}
                      bold
                      // color="#000"
                      color={el === view ? '#fff' : '#000'}
                      center>
                      {el}
                    </UI.Text>
                  </AnimatedTouchable>
                ))}
              </UI.Flex>
              {/* <UI.InputBlueText
                styles={{marginTop: 25}}
                placeholder="Party Name "
                icontype="e"
                icon="chevron-down"
                value={view}
                onPress={() => {
                  // setIsDatePickerVisible(true);
                  setShowDropDownList(!showDropDownList);
                }}
              /> */}

              {/* {showDropDownList ? (
                <View style={style.autoCompleate}>
                  <TouchableOpacity
                    onPress={() => {
                      setShowDropDownList(!showDropDownList);
                      setView('Party View');
                    }}
                    style={{
                      // borderBottomWidth: 1,
                      elevation: 3,
                      backgroundColor: '#fff',
                      padding: 15,
                    }}>
                    <UI.Text color={colors.grey}>Party View</UI.Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setShowDropDownList(!showDropDownList);
                      setView('Distributor');
                    }}
                    style={{padding: 15}}>
                    <UI.Text color={colors.grey}>Distributor View</UI.Text>
                  </TouchableOpacity>
                </View>
              ) : null} */}
            </UI.Div>
          </UI.Div>
          <UI.Div mb={20}>
            <UI.ButtonViolet
              loading={btnLoading}
              text="Next"
              onPress={async () => {
                if (partyID != null) {
                  dispatch(
                    addPartyDetails({
                      partyName: partyName,
                      partyId: partyID,
                      view: view == 'Party View' ? 0 : 1,
                    }),
                  );
                  props.navigation.navigate('PackingHome', {
                    partyID,
                    expDate,
                    view: view == 'Party View' ? 0 : 1,
                    scan: false,
                  });
                } else {
                  Alert.alert('', 'Please select your party name!');
                }
              }}
            />
          </UI.Div>
        </UI.Flex>
      </UI.Container>
    </_Layout>
  );
};

const style = StyleSheet.create({
  container: {
    elevation: 2,
  },
  btnAddNew: {
    backgroundColor: '#1180df',
    paddingLeft: 5,
    paddingRight: 5,
    width: 90,
    height: 25,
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
    top: 25,
    zIndex: 9,
  },
  autoCompleate: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 0,
    marginBottom: 0,
    maxHeight: 200,
    elevation: 3,
  },
});

export default Packing;
