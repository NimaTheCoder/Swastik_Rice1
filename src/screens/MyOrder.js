import React from 'react';
import {
  ScrollView,
  RefreshControl,
  StyleSheet,
  TextInput,
  Modal,
  View,
  Text,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import {fonts, colors} from '../components/Design';
import {Date as DateUtility} from '../utility/Utility';
import Global from '../utility/Global';
import Item from '../components/MyOrders/Item';
import _MyOrders from '../../BAL/_MyOrders';
import Tools from '../components/UI/Tools';
import DateRangePicker from '../utility/DateRangePicker'; // Import DateRangePicker
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AutoCompleate from '../components/UI/AutoCompleate';
import _Party from '../../BAL/_Party';
export default class MyOrder extends Global {
  constructor(props) {
    super(props);
    this.action = new _MyOrders();
    this.actionNew = new _Party();

    this.toolsRef = React.createRef();
    this.state = {
      partyID: null,
      partyName: '',
      isCustomer: false,
      partyLoading: false,
      isPartyListVisible: false,
      partyList: [],
      fromDate: DateUtility.revDate(
        DateUtility.getDateStringByDate(
          DateUtility.addDays(DateUtility.getToday(), -7),
          '-',
        ),
        '-',
        '-',
      ),
      toDate: DateUtility.revDate(
        DateUtility.getDateStringByDate(
          DateUtility.addDays(DateUtility.getToday(), 0),
          '-',
        ),
        '-',
        '-',
      ),
      dateRange: false,
      refreshing: false,
      data: [],
      filterdata: [],
      modalVisible: false,
      orderDetailsData: {},
      companyName: '',
    };
    this.RESPONSE_ID = 0;
    this.debounceTimer = null;
    this.showModal = this.showModal.bind(this);
    this.orderDetails = this.orderDetails.bind(this);
    this.hideModal = this.hideModal.bind(this);
    this.dispatchDetails = this.dispatchDetails.bind(this);
  }

  componentDidMount() {
    // this.setState({
    //   fromDate: DateUtility.revDate(
    //     DateUtility.getDateStringByDate(
    //       DateUtility.addDays(DateUtility.getToday(), -30),
    //       '-',
    //     ),
    //     '-',
    //     '-',
    //   ),
    //   toDate: DateUtility.revDate(
    //     DateUtility.getDateStringByDate(
    //       DateUtility.addDays(DateUtility.getToday(), 0),
    //       '-',
    //     ),
    //     '-',
    //     '-',
    //   ),
    // });
    const focused = this.props.navigation.addListener('focus', async () => {
      const CRD = await this.getUCRD();
      console.log('CRD', CRD);
      this.setState({
        companyName: CRD.COMPANY,
        isCustomer: CRD.ISCUSTOMER,
        fromDate: DateUtility.revDate(
          DateUtility.getDateStringByDate(
            DateUtility.addDays(DateUtility.getToday(), -7),
            '-',
          ),
          '-',
          '-',
        ),
        toDate: DateUtility.revDate(
          DateUtility.getDateStringByDate(
            DateUtility.addDays(DateUtility.getToday(), 0),
            '-',
          ),
          '-',
          '-',
        ),
      });
      this._onRefresh();
    });
    return () => {
      focused();
    };
  }

  hideModal() {
    this.setState({
      modalVisible: false,
    });
  }

  async _onRefresh() {
    this.setState({
      refreshing: true,
      data: [],
      filterdata: [],
    });
    const {fromDate, toDate, partyID} = this.state;

    const response = await this.action.getOrders({
      body: {
        fromDate: DateUtility.revDate(fromDate, '-', '/'),
        toDate: DateUtility.revDate(toDate, '-', '/'),
        PartyID: partyID,
      },
    });
    if (response != false) {
      this.setState({
        data: response,
        filterdata: response,
        refreshing: false,
      });
    } else {
      this.setState({
        data: [],
        filterdata: [],
        refreshing: false,
      });
    }
  }

  dispatchDetails(id, qt) {
    this.props.navigation.navigate('MyOrderDetails', {id, qt});
  }

  async orderDetails(orderNo) {
    this.props.navigation.navigate('OrderDetailsViewer', {
      orderNo: orderNo,
      isMyOrder: true,
    });
  }

  serachOrder(search) {
    const {data} = this.state;

    if (search.length !== 0) {
      const searchRes = data.filter(
        item =>
          item?.salesOrderNo?.toString().includes(search) ||
          item?.partyName?.toLowerCase().includes(search.toLowerCase()),
      );
      this.setState({
        filterdata: searchRes,
      });
    } else {
      this.setState({
        filterdata: data,
      });
    }
  }

  showModal(data) {
    if (data === true) {
      this.setState({
        modalVisible: true,
      });
    }
  }

  handleTextChange = value => {
    if (value.trim().length == 0) {
      this.setState({partyID: null}, () => {
        this._onRefresh();
      });
    }
    this.setState({partyName: value});
    this.RESPONSE_ID += 1;

    // Clear the previous timer if input changes
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }

    // Set a new timer
    this.debounceTimer = setTimeout(() => {
      this.searchParty(value, this.RESPONSE_ID);
    }, 500); // 500ms delay
  };

  searchParty = async (value, ID) => {
    this.setState({
      partyList: [],
      partyID: null,
      isPartyListVisible: false,
      partyLoading: true,
    });

    if (value?.trim()?.length > 1) {
      const response = await this.actionNew.searchParty(value);

      if (
        response !== false &&
        ID === this.RESPONSE_ID &&
        response.length > 0
      ) {
        this.setState({
          partyList: response,
          isPartyListVisible: true,
        });
      } else {
        this.setState({isPartyListVisible: true});
      }
      this.setState({partyLoading: false});
    } else {
      this.setState({
        isPartyListVisible: false,
        partyLoading: false,
      });
    }
  };

  componentWillUnmount() {
    // Clear any remaining timer when the component unmounts
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
  }

  render() {
    const {
      fromDate,
      toDate,
      dateRange,

      filterdata,
      modalVisible,
      refreshing,
      isCustomer,
      partyLoading,
      partyName,
      isPartyListVisible,
      partyList,
      partyID,
    } = this.state;
    console.log('isCustomer88888888888888888888888', isCustomer);
    return (
      <_Layout
        tools={
          <Tools
            ref={ref => {
              this.toolsRef = ref;
            }}
          />
        }
        carthide={true}
        title="My Orders"
        {...this.props}>
        <UI.Div p={10}>
          <UI.Div mb={10}>
            <TextInput
              onChangeText={text => {
                this.serachOrder(text);
              }}
              placeholderTextColor={'#000'}
              placeholder="Search Order.."
              style={{
                width: '100%',
                height: 40,
                borderRadius: 4,
                paddingLeft: 10,
                elevation: 1,
                color: '#000',
                backgroundColor: '#fff',
              }}
            />
          </UI.Div>
          <UI.Div mb={10}>
            <UI.Flex middle flex p={8} spaceb>
              <UI.Flex p={0} m={0} width="50%">
                <AntDesign name="calendar" size={25} color={colors.tute} />
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => {
                    this.setState({
                      dateRange: true,
                    });
                  }}>
                  <UI.Text style={style.dateBox}>
                    {DateUtility.revDate(fromDate, '-', '/')} -{' '}
                    {DateUtility.revDate(toDate, '-', '/')}
                  </UI.Text>
                </TouchableOpacity>
              </UI.Flex>
              <UI.Div width="45%">
                {isCustomer === false ? (
                  <View style={{flexDirection: 'row', marginBottom: 10}}>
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
                      onChangeText={value => this.handleTextChange(value)}
                    />
                    <AutoCompleate
                      style={style.autoCompleate}
                      isVisible={isPartyListVisible}
                      data={partyList}
                      item={item => {
                        return (
                          <TouchableOpacity
                            style={{padding: 10, elevation: 4}}
                            onPress={() => {
                              Keyboard.dismiss();
                              this.setState(
                                {
                                  isPartyListVisible: false,
                                  partyName: item.name,
                                  partyID: item.id,
                                },
                                () => {
                                  // Optional: Log after state update to confirm partyID is set correctly
                                  this._onRefresh(); // Call _onRefresh after state has updated
                                },
                              );

                              // setIsPartyListVisible(false);
                              // setPartyName(item.name);
                              // setPartyID(item.id);
                              // setMobileNo(item.mobile);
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
                  </View>
                ) : null}
              </UI.Div>
            </UI.Flex>
          </UI.Div>
          <ScrollView
            keyboardShouldPersistTaps="always"
            style={{minHeight: 100, marginBottom: '20%', zIndex: -1}}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={this._onRefresh.bind(this)}
              />
            }>
            {filterdata.map((item, i) => (
              <Item
                isCustomer={isCustomer}
                key={i}
                {...item}
                companyName={this.state.companyName}
                orderDetails={this.orderDetails}
                dispatchDetails={this.dispatchDetails}
                showModal={this.showModal}
                onRefresh={this._onRefresh.bind(this)}
              />
            ))}

            {filterdata.length === 0 && (
              <UI.Flex width="100%" center mt={70}>
                <UI.Text font={fonts.mm} color={colors.violet} size={15}>
                  No Order found.
                </UI.Text>
              </UI.Flex>
            )}
            <UI.Div height={35} />
          </ScrollView>
        </UI.Div>
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            this.setState({
              modalVisible: false,
            });
          }}>
          <KeyboardAwareScrollView
            style={{flex: 1}}
            keyboardShouldPersistTaps="always">
            <UI.Div
              bg="#fff"
              width={380}
              pl={15}
              pt={20}
              pb={50}
              pr={15}
              maxwidth="98%"
              ml="auto"
              mr="auto"
              o={8}>
              <UI.Flex end>
                <TouchableOpacity
                  onPress={() => {
                    this.setState({
                      partyName: '',
                      btnLoading: false,
                      modalVisible: false,
                    });
                  }}>
                  <AntDesign name="closecircleo" size={20} color="#000" />
                </TouchableOpacity>
              </UI.Flex>
              <UI.Text
                center
                font={fonts.mb}
                mb={10}
                size={18}
                color={colors.violet}>
                Update Order
              </UI.Text>

              <UI.InputBlue
                mb={20}
                full
                placeholder="Party Name"
                icontype="a"
                icon="user"
                value={this.state.partyName}
                onChangeText={value => {
                  this.setState({
                    partyName: value,
                  });
                }}
              />
              <UI.InputBlue
                mb={20}
                full
                placeholder="Order quantity"
                icontype="a"
                icon="user"
                value={this.state.partyName}
                onChangeText={value => {
                  this.setState({
                    partyName: value,
                  });
                }}
              />
              <UI.Div>
                <UI.InputBlue
                  full
                  placeholder="City"
                  icon="location-pin"
                  value={this.state.cityName}
                  onChangeText={value => {
                    RESPONSE_ID = RESPONSE_ID + 1;
                    this.searchCity(value, RESPONSE_ID);
                  }}
                />
                <ActivityIndicator
                  size={10}
                  style={[
                    style.cityLoading,
                    this.state.cityLoading != true ? {opacity: 0} : null,
                  ]}
                  color={colors.violet}
                />
              </UI.Div>
              <UI.Div mt={40}>
                <UI.ButtonViolet
                  loading={this.state.btnLoading}
                  text="ADD NEW PARTY"
                  onPress={() => {
                    this.addParty();
                  }}
                />
              </UI.Div>
            </UI.Div>
          </KeyboardAwareScrollView>
        </Modal>
        {dateRange && (
          <DateRangePicker
            key={2}
            hide={() => {
              this.setState({
                dateRange: false,
              });
            }}
            initialRange={[fromDate, toDate]}
            onSuccess={(s, e) => {
              this.setState(
                {
                  fromDate: s,
                  toDate: e,
                },
                () => {
                  this._onRefresh();
                },
              );
            }}
          />
        )}
      </_Layout>
    );
  }
}

const style = StyleSheet.create({
  dateBox: {
    color: colors.tute,
    borderBottomColor: colors.tute,
    borderBottomWidth: 1,
    fontWeight: 'bold',
    fontSize: 11,
    paddingTop: 5,
    paddingBottom: 5,
    marginLeft: 10,
    marginRight: 10,
    height: 30,
    textAlign: 'center',
  },
  actionIcon: {
    marginLeft: 20,
  },
  badg: {
    backgroundColor: colors.tute,
    height: 10,
    width: 10,
    borderRadius: 20,
    marginLeft: 'auto',
    marginBottom: -12,
    position: 'relative',
    zIndex: 99,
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
  dateBox: {
    color: colors.tute,
    borderBottomColor: colors.tute,
    borderBottomWidth: 1,
    fontWeight: 'bold',
    fontSize: 12,
    paddingTop: 5,
    paddingBottom: 5,
    marginLeft: 10,
    marginRight: 10,
    height: 30,
    textAlign: 'center',
  },
  autoCompleate: {
    width: '100%',
    zIndex: 1,
    top: 40,
    position: 'absolute',
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 0,
    marginBottom: 0,
    maxHeight: 200,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
});
