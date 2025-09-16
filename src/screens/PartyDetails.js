import React from 'react';
import {
  Alert,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Global from '../utility/Global';
import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import {fonts, colors} from '../components/Design';
import {Date as DateUtility, General as Utility} from '../utility/Utility';

import DateTimePickerModal from 'react-native-modal-datetime-picker';

import AsyncStorage from '@react-native-async-storage/async-storage';
import Tools from '../components/UI/Tools';
import AutoCompleate from '../components/UI/AutoCompleate';
import {bookNewOrder} from '../utility/Order';
import _Party from '../../BAL/_Party';
import _Order from '../../BAL/_Order';

import AddPartyModal from '../components/Party/AddPartyModal';

let RESPONSE_ID = 0;
export default class PartyDetails extends Global {
  constructor(props) {
    super(props);
    this.action = new _Party();
    this._Order = new _Order();
    this.toolsRef = React.createRef();
    this.state = {
      cartCount: 0,
      showPartyModal: false,
      isDatePickerVisible: false,
      expDate: DateUtility.getTodayString(),
      partyName: '',
      partyID: null,
      partyList: [],
      partyLoading: false,
      totalPrice: 0.0,
      btnLoading: false,
      isCustomer: false,
    };
    this.hidePartyModal = this.hidePartyModal.bind(this);
  }
  componentDidMount() {
    this._focused = this.props.navigation.addListener('focus', async () => {
      let count = this.getCartCount();
      const response = this.getSelectedCatalogueList();
      let totalPrice = 0.0;
      if (response.length > 0) {
        totalPrice = Utility.updateAmount(response);
      }
      const CRD = await this.getUCRD();
      if (CRD.ISCUSTOMER == true) {
        this.setState({
          partyID: CRD.USERID == undefined ? null : CRD.USERID,
          isCustomer: true,
          cartCount: count,
          totalPrice: totalPrice,
        });
      } else {
        this.setState({
          cartCount: count,
          totalPrice: totalPrice,
        });
      }
    });
    this._blur = this.props.navigation.addListener('blur', async () => {
      this.setState({
        cartCount: 0,
        showModal: false,
        isDatePickerVisible: false,
        expDate: DateUtility.getTodayString(),
        partyName: '',
        partyID: null,
        partyList: [],
        totalPrice: 0.0,
      });
    });
  }
  componentWillUnmount() {
    this._focused();
    this._blur();
  }
  showDatePicker = () => {
    this.setState({
      isDatePickerVisible: true,
    });
  };

  hideDatePicker = () => {
    this.setState({
      isDatePickerVisible: false,
    });
  };
  hidePartyModal = (id, name) => {
    if (id != undefined) {
      this.setState({
        showPartyModal: false,
        partyName: name,
        partyID: id,
      });
    } else {
      this.setState({
        showPartyModal: false,
      });
    }
  };

  showPartyModal = () => {
    this.setState({
      showPartyModal: true,
    });
  };
  handleConfirm = date => {
    this.setState({
      expDate: DateUtility.getTodayStringBydate(date),
      isDatePickerVisible: false,
    });
  };
  async searchParty(search, ID) {
    this.setState({
      partyList: [],
      partyID: null,
      partyName: search,
      isPartyListVisible: false,
      partyLoading: true,
    });
    if (search != '') {
      const response = await this.action.searchParty(search);
      if (response != false && ID == RESPONSE_ID) {
        this.setState({
          partyList: response,
          isPartyListVisible: true,
        });
      }
      this.setState({
        partyLoading: false,
      });
    } else {
      this.setState({
        partyLoading: false,
      });
    }
  }
  async placedOrder() {
    try {
      this.toolsRef.showLoader();
      this.setState({
        btnLoading: true,
      });
      const CRD = await this.getUCRD();
      const catList = this.getSelectedCatalogueList();
      const expDate = CRD.ISCUSTOMER == true ? null : this.state.expDate;

      const req = await bookNewOrder(
        this.state.partyID,
        CRD.USERID,
        catList,
        expDate,
      );

      if (req != false) {
        this.emptyCart();
        this.toolsRef.hideLoader();
        this.setState({
          btnLoading: false,
        });
        this.props.navigation.navigate('OrderPlaced', req);
      } else {
        this.toolsRef.hideLoader();
        Alert.alert('Error', 'Some error found');
      }
      this.toolsRef.hideLoader();
      this.setState({
        btnLoading: false,
      });
    } catch (ex) {
      this.toolsRef.hideLoader();
      console.log(ex);
      this.setState({
        btnLoading: false,
      });
      Alert.alert('Error', 'Some error found');
    }
  }

  render() {
    return (
      <_Layout
        tools={
          <Tools
            ref={ref => {
              this.toolsRef = ref;
            }}
          />
        }
        title="Party Details"
        cartCount={this.state.cartCount}
        {...this.props}>
        {this.state.cartCount > 0 ? (
          <UI.Container p={15} style={{flex: 1}}>
            <UI.Flex spaceb column style={{flex: 1}}>
              <UI.Div
                width="100%"
                mb={15}
                bg="#fff"
                p={15}
                o={10}
                style={style.container}>
                {this.state.isCustomer == false ? (
                  <>
                    <ActivityIndicator
                      size={10}
                      style={[
                        style.partyLoading,
                        this.state.partyLoading != true ? {opacity: 0} : null,
                      ]}
                      color={colors.violet}
                    />
                    <UI.InputBlue
                      placeholder="Party Name"
                      icontype="a"
                      icon="user"
                      value={this.state.partyName}
                      onChangeText={value => {
                        RESPONSE_ID = RESPONSE_ID + 1;
                        this.searchParty(value, RESPONSE_ID);
                      }}
                    />
                    <UI.Div ml="auto" mt={-32} mb={5}>
                      <TouchableOpacity
                        style={style.btnAddNew}
                        activeOpacity={0.8}
                        onPress={() => {
                          this.showPartyModal();
                        }}>
                        <UI.Text color="#fff" size={12}>
                          <AntDesign
                            name="pluscircleo"
                            size={10}
                            color="#fff"
                          />{' '}
                          Add new
                        </UI.Text>
                      </TouchableOpacity>
                    </UI.Div>
                    <AutoCompleate
                      style={style.autoCompleate}
                      isVisible={this.state.isPartyListVisible}
                      data={this.state.partyList}
                      item={item => {
                        return (
                          <TouchableOpacity
                            style={{padding: 10}}
                            onPress={() => {
                              Keyboard.dismiss();
                              this.setState({
                                isPartyListVisible: false,
                                partyName: item.name,
                                partyID: item.id,
                              });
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

                {this.state.isCustomer == true ? (
                  <>
                    <UI.Text
                      mb={-10}
                      color={colors.blue}
                      font={fonts.mb}
                      size={12}>
                      Select Expected Delivery Date
                    </UI.Text>
                    <UI.InputBlueText
                      styles={{marginTop: 15, marginBottom: 30}}
                      placeholder="Party Name"
                      icontype="a"
                      icon="calendar"
                      value={this.state.expDate}
                      onPress={() => {
                        this.setState({
                          isDatePickerVisible: true,
                        });
                      }}
                    />
                  </>
                ) : (
                  <UI.InputBlueText
                    styles={{marginTop: 15, marginBottom: 30}}
                    placeholder="Party Name"
                    icontype="a"
                    icon="calendar"
                    value={this.state.expDate}
                    onPress={() => {
                      this.setState({
                        isDatePickerVisible: true,
                      });
                    }}
                  />
                )}
              </UI.Div>
              <UI.Div>
                <UI.ButtonViolet
                  loading={this.state.btnLoading}
                  text="PROCEED TO CHECKOUT"
                  onPress={() => {
                    if (this.state.partyID != null)
                      Alert.alert(
                        '',
                        'Are you sure you want to create an order?',
                        [
                          {
                            text: 'Yes',
                            onPress: () => {
                              this.placedOrder();
                            },
                          },
                          {
                            text: 'No',
                          },
                        ],
                        {cancelable: false},
                      );
                    else Alert.alert('', 'Please select your party name!');
                  }}
                />
                <UI.Flex
                  spaceb
                  width="100%"
                  mt={20}
                  mb={10}
                  ml="auto"
                  mr="auto">
                  <UI.Div minwidth="50%" maxwidth="50%">
                    <UI.Text font={fonts.mm} color={colors.violet} size={15}>
                      Total Price :
                    </UI.Text>
                  </UI.Div>
                  <UI.Flex end minwidth="50%" maxwidth="50%">
                    <UI.Text font={fonts.mm} color={colors.violet} size={15}>
                      ₹ {this.state.totalPrice}
                    </UI.Text>
                  </UI.Flex>
                </UI.Flex>
              </UI.Div>
            </UI.Flex>
          </UI.Container>
        ) : (
          <UI.Flex column middle width="100%" mt="70%">
            <UI.Text font={fonts.mm} color={colors.violet} size={17}>
              Your cart is empty.
            </UI.Text>
            <UI.ButtonViolet
              mt={20}
              width="70%"
              text="BACK TO CATALOGUE"
              onPress={() => {
                this.props.navigation.navigate('Catalogue');
              }}
            />
          </UI.Flex>
        )}

        <DateTimePickerModal
          isVisible={this.state.isDatePickerVisible}
          mode="date"
          date={DateUtility.parseDate(this.state.expDate)}
          onConfirm={this.handleConfirm}
          onCancel={this.hideDatePicker}
          minimumDate={DateUtility.getToday()}
          onHideAfterConfirm={this.hideDatePicker}
        />
        <AddPartyModal
          hideModal={this.hidePartyModal}
          showModal={this.state.showPartyModal}
        />
      </_Layout>
    );
  }
}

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
    marginTop: 0,
    marginBottom: 0,
    maxHeight: 200,
    elevation: 3,
  },
});
