import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Modal,
  View,
  Dimensions,
  ScrollView,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
// import Modal from 'react-native-modal';

import AntDesign from 'react-native-vector-icons/AntDesign';

import Global from '../../utility/Global';

import _Party from '../../../BAL/_Party';

import * as UI from '../UI/UI';
import {colors, fonts} from '../Design';

import AutoCompleate from '../UI/AutoCompleate';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {addPartyName} from '../../redux/reducerSlice/SampleSlice';
import _Layout from '../../components/_Layout';
import AddCityModal from './AddCityModal';

let RESPONSE_ID = 0;
export default class CatalogModal extends Global {
  constructor(props) {
    super(props);
    this.action = new _Party();
    this.state = {
      partyName: '',
      partyId: '',
      mobileNo: '',
      addressLine1: '',
      gstn: '',
      customerType: '',

      cityName: '',
      cityId: '',
      cityList: [],
      cityLoading: false,
      isCityListVisible: false,
      customername: '',
      customerId: '',
      customerList: [],
      customerLoading: false,
      isCustomerListVisible: false,
      parentPartyname: '',
      parentPartyId: '',
      parentPartyList: [],
      parentPartyLoading: false,
      isparentPartyListVisible: false,
      btnLoading: false,
      showCityModal: false,
    };
  }
  async searchCity(search, ID) {
    this.setState({
      cityList: [],
      cityId: null,
      cityName: search,
      isCityListVisible: false,
      cityLoading: true,
    });
    if (search != '') {
      const response = await this.action.searchCity(search);
      if (response != false && ID == RESPONSE_ID) {
        this.setState({
          cityList: response,
          isCityListVisible: true,
        });
      }
      this.setState({
        cityLoading: false,
      });
    } else {
      this.setState({
        cityLoading: false,
      });
    }
  }

  async searchCustomerType(search, ID) {
    this.setState({
      customerList: [],
      customerId: null,
      customername: search,
      isCustomerListVisible: false,
      customerLoading: true,
    });
    if (search != '') {
      const response = await this.action.searchCustomerType(search);
      console.log('response', response);
      if (response != false && ID == RESPONSE_ID) {
        this.setState({
          customerList: response,
          isCustomerListVisible: true,
        });
      }
      this.setState({
        customerLoading: false,
      });
    } else {
      this.setState({
        customerLoading: false,
      });
    }
  }

  async searchParentparty() {
    // this.setState({
    //   parentPartyList: [],
    //   parentPartyId: null,
    //   parentPartyname: search,
    //   isparentPartyListVisible: false,
    //   parentPartyLoading: true,
    // });
    // if (search != '') {
    const response = await this.action.searchParentParty();

    if (response != false) {
      this.setState({
        parentPartyList: response,
        isparentPartyListVisible: true,
      });
    } else {
      Alert.alert('', 'No data found');
      this.setState({
        isparentPartyListVisible: false,
      });
    }
  }
  //   this.setState({
  //     parentPartyLoading: false,
  //   });
  // } else {
  //   this.setState({
  //     parentPartyLoading: false,
  //   });
  // }

  async addParty() {
    console.log('------>>>>>', this.props);
    try {
      this.setState({
        btnLoading: true,
      });
      let data = {
        name: this.state.partyName,
        mobile: this.state.mobileNo,
        addressLine1: this.state.addressLine1,
        gstn: this.state.gstn,
        customerType: this.state.customerType,
        // parentType: this.state.parentType,
        parentPartyName: this.state.parentPartyname,
        parentPartyId: this.state.parentPartyId,
        cityId: this.state.cityId,
        isProspect: 'true',
      };
      console.log(
        '------------------------data to CREATE PARTY-----------------',
        data,
      );
      if (
        data.name != null &&
        data.name != '' &&
        data.cityId != null &&
        data.cityId != '' &&
        data.mobile != '' &&
        data.mobile != null
      ) {
        {
          console.log('data.mobile', data.mobile.length);
        }
        if (data.mobile.length !== 10) {
          this.setState({
            btnLoading: false,
          });
          Alert.alert('', 'Mobile number is incorrect');
          return;
        }
        {
          console.log('mobileNo=-=-=-->>>>>', this.state.mobileNo);
        }
        const response = await this.action.createParty(data);
        console.log(
          '------------------>response TO CREATE PARTY---------->',
          response,
        );
        await AsyncStorage.setItem(
          'userOnner',
          JSON.stringify({
            partyID: response.id,
            expDate: this.props.date,
            partyName: this.state.partyName,
            mobile: this.state.mobileNo,
          }),
        );
        if (response != false) {
          this.setState({
            partyName: '',
            mobileNo: '',
            addressLine1: '',
            gstn: '',
            customername: '',
            customerId: '',
            customerList: [],
            customerLoading: false,
            isCustomerListVisible: false,
            // parentType: '',
            parentPartyname: '',
            parentPartyId: '',
            parentPartyList: [],
            parentPartyLoading: false,
            isparentPartyListVisible: false,
            cityName: '',
            cityId: '',
            cityList: [],
            cityLoading: false,
            isCityListVisible: false,
            btnLoading: false,
          });
          this.props.navigation.navigate('Scan', {
            partyID: response.id,
            expDate: this.props.date,
          });
          this.props.hideModal(response.id, response.name);
        }
      } else {
        this.setState({
          btnLoading: false,
        });
        Alert.alert('', 'Please fill Party Name, City and Mobile no!');
      }
    } catch (ex) {
      this.setState({
        btnLoading: false,
      });
      Alert.alert('', 'Something went wrong');
    }
  }

  showCityModals = () => {
    this.setState({showCityModal: true});
  };
  hideCityModal = (id, name) => {
    if (id !== undefined) {
      this.setState({showCityModal: false});
      // this.setState({ cityName: name, cityId: id }); // if you need to store these
    } else {
      this.setState({showCityModal: false});
    }
  };

  render() {
    return (
      <>
     
          <Modal
            animationType="slide"
            transparent={true}
            visible={this.props.showModal}
            onRequestClose={() => {
              this.setState({
                partyName: '',
                mobileNo: '',
                addressLine1: '',
                gstn: '',
                customername: '',
                customerId: '',
                customerList: [],
                customerLoading: false,
                isCustomerListVisible: false,
                parentType: '',
                cityName: '',
                cityId: '',
                cityList: [],
                cityLoading: false,
                isCityListVisible: false,
                parentPartyname: '',
                parentPartyId: '',
                parentPartyList: [],
                parentPartyLoading: false,
                isparentPartyListVisible: false,
                btnLoading: false,
              });
              this.props.hideModal();
            }}
            >
            <View style={style.centeredView}>
              <View style={style.modalView}>
                <KeyboardAwareScrollView
                  // style={{}}
                  keyboardShouldPersistTaps="always">
                  <UI.Div
                  // bg="#fff"
                  // width={380}
                  // pl={15}
                  // pt={20}
                  // pb={50}
                  // pr={15}
                  // maxwidth="98%"
                  // ml="auto"
                  // mr="auto"
                  // o={8}
                  >
                    <UI.Flex end>
                      <TouchableOpacity
                        onPress={() => {
                          this.setState({
                            partyName: '',
                            mobileNo: '',
                            addressLine1: '',
                            gstn: '',
                            customername: '',
                            customerId: '',
                            customerList: [],
                            customerLoading: false,
                            isCustomerListVisible: false,
                            parentType: '',
                            cityName: '',
                            cityId: '',
                            cityList: [],
                            cityLoading: false,
                            isCityListVisible: false,
                            btnLoading: false,
                          });
                          this.props.hideModal();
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
                      ADD NEW PARTY
                    </UI.Text>
                    <UI.Text
                      center
                      font={fonts.mm}
                      size={12}
                      mb={30}
                      color="#777">
                      Submit Party Details & Click “Add New Party” Button To
                      Save
                    </UI.Text>
                    <ScrollView
                      keyboardShouldPersistTaps="handled"
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{padding: 10}}>
                      <UI.Div>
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
                          maxLength={15}
                          keyboardType="numeric"
                          placeholder="Mobile Number"
                          icontype="a"
                          icon="mobile1"
                          value={this.state.mobileNo}
                          onChangeText={value => {
                            this.setState({
                              mobileNo: value.replace(/[^0-9]/g, ''),
                            });
                          }}
                        />
                        <UI.InputBlue
                          mb={20}
                          full
                          maxLength={15}
                          placeholder="Address Line 1"
                          icon="map"
                          value={this.state.addressLine1}
                          onChangeText={value => {
                            this.setState({
                              addressLine1: value,
                            });
                          }}
                        />
                        <UI.InputBlue
                          mb={20}
                          full
                          maxLength={15}
                          placeholder="GSTN NO."
                          icon="unread"
                          value={this.state.gstn}
                          onChangeText={value => {
                            this.setState({
                              gstn: value,
                            });
                          }}
                        />
                        <UI.Div>
                          <UI.InputBlue
                            mb={20}
                            full
                            maxLength={15}
                            placeholder="Customer Type"
                            icon="users"
                            value={this.state.customername}
                            onChangeText={value => {
                              RESPONSE_ID = RESPONSE_ID + 1;
                              this.searchCustomerType(value, RESPONSE_ID);
                            }}
                          />
                          <ActivityIndicator
                            size={10}
                            style={[
                              style.customerLoader,
                              this.state.customerLoading != true
                                ? {opacity: 0}
                                : null,
                            ]}
                            color={colors.violet}
                          />
                          <AutoCompleate
                            style={style.autoCompleate}
                            isVisible={this.state.isCustomerListVisible}
                            data={this.state.customerList}
                            item={item => {
                              return (
                                <TouchableOpacity
                                  style={{padding: 10}}
                                  onPress={() => {
                                    this.setState({
                                      isCustomerListVisible: false,
                                      customername: item.name,
                                      customerId: item.id,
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
                        </UI.Div>
                        <UI.Div>
                          <UI.InputBlue
                            mb={20}
                            full
                            maxLength={15}
                            placeholder="Parent Party"
                            icontype="a"
                            icon="deleteusergroup"
                            value={this.state.parentPartyname}
                            on
                            onFocus={() => this.searchParentparty()}
                          />
                          {/* <ActivityIndicator
                      size={10}
                      style={[
                        style.customerLoader,
                        this.state.parentPartyLoading != true ? {opacity: 0} : null,
                      ]}
                      color={colors.violet}
                    /> */}
                          <AutoCompleate
                            style={style.autoCompleate}
                            isVisible={this.state.isparentPartyListVisible}
                            data={this.state.parentPartyList}
                            item={item => {
                              return (
                                <TouchableOpacity
                                  style={{padding: 10}}
                                  onPress={() => {
                                    this.setState({
                                      isparentPartyListVisible: false,
                                      parentPartyname: item.name,
                                      parentPartyId: item.id,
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
                        </UI.Div>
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
                          {/* Add new city button design */}
                          <UI.Div ml="auto" mt={-32} mb={5}>
                            <TouchableOpacity
                              style={style.btnAddNew}
                              activeOpacity={0.8}
                              onPress={this.showCityModals}>
                              <UI.Text color="#fff" size={14}>
                                <AntDesign
                                  name="pluscircleo"
                                  size={10}
                                  color="#fff"
                                />{' '}
                                Add new
                              </UI.Text>
                            </TouchableOpacity>
                          </UI.Div>

                          <ActivityIndicator
                            size={10}
                            style={[
                              style.cityLoading,
                              this.state.cityLoading != true
                                ? {opacity: 0}
                                : null,
                            ]}
                            color={colors.violet}
                          />
                          <AutoCompleate
                            style={style.autoCompleate}
                            isVisible={this.state.isCityListVisible}
                            data={this.state.cityList}
                            item={item => {
                              return (
                                <TouchableOpacity
                                  style={{padding: 10}}
                                  onPress={() => {
                                    this.setState({
                                      isCityListVisible: false,
                                      cityName: item.name,
                                      cityId: item.id,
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
                    </ScrollView>
                  </UI.Div>
                </KeyboardAwareScrollView>
              </View>
            </View>
          </Modal>

          <AddCityModal
            hideModal={this.hideCityModal}
            showModal={this.state.showCityModal}
            navigation={this.props.navigation}

            />
     
      </>
    );
  }
}

export const style = StyleSheet.create({
  centeredView: {
    backgroundColor: 'rgba(0,0,0,0.1)',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    height: 600,
    backgroundColor: 'white',
    borderRadius: 20,
    width: '90%',
    padding: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  cityLoading: {
    position: 'absolute',
    left: 15,
    top: 10,
    zIndex: 9,
  },
  customerLoader: {
    position: 'absolute',
    left: 18,
    top: 10,
    zIndex: 9,
  },
  autoCompleate: {
    backgroundColor: '#fff',
    marginTop: 0,
    marginBottom: 0,
    maxHeight: 200,
    elevation: 3,
  },
  btnAddNew: {
    backgroundColor: '#1180df',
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
});
