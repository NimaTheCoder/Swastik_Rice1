import React, {useContext, useEffect, useState, useRef} from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Wr,
  Keyboard,
} from 'react-native';

import * as UI from '../../components/UI/UI';
import {Date as DateUtility} from '../../utility/Utility';
import {colors, fonts} from '../../components/Design';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {useNavigation} from '@react-navigation/native';
import _MyOrder from '../../../BAL/_MyOrders';
import _Party from '../../../BAL/_Party';
import AutoCompleteOrderNo from '../UI/AutoCompleteOrderNo';
import Share from 'react-native-share';
import GlobalContext from '../../context/GlobalContext';
import RNFetchBlob from 'rn-fetch-blob';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Linking} from 'react-native';
import AutoCompleate from '../../components/UI/AutoCompleate';
import AddPartyModal from '../../components/Party/AddPartyModal';

let RESPONSE_ID = 0;

const Item = props => {
  const navigation = useNavigation();
  const globalContext = useContext(GlobalContext);
  const action = useRef(new _Party()).current;

  const [loader, setloader] = useState(false);
  const [viewLoader, setViewLoader] = useState(false);

  const [shareloader, setShareloader] = useState(false);
  const [orderNoList, setorderNoList] = useState([]);
  const [orderListLoading, setorderListLoading] = useState(false);
  const [orderListVisible, setorderListVisible] = useState();
  const [toOrderNo, setToorderNo] = useState('');
  const [toOrderID, setToOrderID] = useState('');
  const [fromOrderId, setfromOrderId] = useState('');
  const [fromOrderNo, setfromOrderNo] = useState('');
  const [modalVisible, setmodalVisible] = useState(false);
  const [isCloneModalVisible, setIsCloneModalVisible] = useState(false);
  const [isShareModalVisible, setIsShareModalVisible] = useState(false);
  const [cloneType, setCloneType] = useState('same');
  const [shareType, setShareType] = useState('same');
  const [partyLoading, setPartyLoading] = useState(false);
  const [partyName, setPartyName] = useState('');
  const [showPartyModal, setShowPartyModal] = useState(false);
  const [isPartyListVisible, setIsPartyListVisible] = useState(false);
  const [partyList, setPartyList] = useState([]);
  const [partyID, setPartyID] = useState(null);
  const [mobileNo, setmobileNo] = useState(null);
  const [cloneLoading, setCloneLoading] = useState(false);

  // const [companyName, setcompanyName] = useState();

  useEffect(() => {
    setfromOrderId(props.orderNo);
    setfromOrderNo(props.salesOrderNo);
  }, []);

  // useEffect(() => {
  //   const useData = async () => {
  //     let res = await globalContext.getUCRD();
  //     console.log('res', res);
  //     setcompanyName(res?.COMPANY);
  //   };
  //   return useData();
  // }, []);

  // const useData = async () => {
  //   let res = await globalContext.getUCRD();
  //   setcompanyName(res?.COMPANY);
  // };
  const handleEdit = async () => {
    setloader(true);
    let req = await new _MyOrder().getOrderDetailsModal(props?.orderNo);
    if (req) {
      setloader(false);
      navigation.navigate('CartPage', {orderDta: props, productDta: req});
    } else {
      Alert.alert('Alert!', 'Something went wrong');
    }
  };

  const viewOrderHandler = async () => {
    setViewLoader(true);
    let req = await new _MyOrder().getOrderDetailsModal(props?.orderNo);
    if (req) {
      setViewLoader(false);
      navigation.navigate('ViewOrders', {orderDta: props, productDta: req});
    } else {
      Alert.alert('Alert!', 'Something went wrong');
    }
  };

  // const handleClone = async () => {
  //   Alert.alert('Alert!', 'Are you sure you want to clone the order!', [
  //     {
  //       text: 'Cancel',
  //       onPress: () => console.log('Cancel Pressed'),
  //       style: 'cancel',
  //     },
  //     {
  //       text: 'OK',
  //       onPress: async () => {
  //         let res = await new _MyOrder().cloneOrder({OrderId: props?.orderNo});
  //         if (res) {
  //           props.onRefresh();
  //         }
  //       },
  //     },
  //   ]);
  // };

  const handleClone = () => {
    setIsCloneModalVisible(true);
  };

  const handleSaveClone = () => {
    if (cloneType === 'same') {
      Alert.alert('Alert!', 'Are you sure you want to clone the order!', [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'OK',
          onPress: async () => {
            setIsCloneModalVisible(false);
            setViewLoader(true);
            try {
              let res = await new _MyOrder().cloneOrder({
                OrderId: props?.orderNo,
              });
              if (res) props.onRefresh();
            } catch (error) {
              console.error('Clone error (same):', error);
              Alert.alert('Something went wrong while cloning.');
            } finally {
              setViewLoader(false);
            }
          },
        },
      ]);
    } else if (cloneType === 'different') {
      if (!partyID) {
        Alert.alert('Please select a party before cloning');
        return;
      }

      Alert.alert(
        'Confirm Clone',
        `Are you sure you want to clone this order to party "${partyName}"?`,
        [
          {text: 'Cancel', style: 'cancel'},
          {
            text: 'OK',
            onPress: async () => {
              setIsCloneModalVisible(false);
              setViewLoader(true);
              try {
                let res = await new _MyOrder().cloneOrder({
                  OrderId: props?.orderNo,
                  PartyId: partyID,
                });
                console.log('res', res);
                if (res) props.onRefresh();
              } catch (error) {
                console.error('Clone error (different):', error);
                Alert.alert('Something went wrong while cloning.');
              } finally {
                setViewLoader(false);
              }
            },
          },
        ],
      );
    } else {
      Alert.alert('Please select a clone type');
    }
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

  const showPartyModals = () => {
    setShowPartyModal(true);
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

  const handleMerge = async () => {
    setmodalVisible(true);
  };

  const dta = {
    FromID: fromOrderId,
    ToID: toOrderID,
  };

  // console.log('dta', dta);

  const handleMergeSubmit = async () => {
    if (fromOrderId === toOrderID) {
      Alert.alert('', 'Both order no is same please change the to order no!');
      return;
    } else if (toOrderID === '') {
      Alert.alert('', 'Please Select Order No!');
      return;
    } else {
      setloader(true);
      let res = await new _MyOrder().mergeOrder({
        FromID: fromOrderId,
        ToID: toOrderID,
      });
      if (res.result) {
        setloader(false);
        setmodalVisible(false);
        Alert.alert('', 'Order Merged Successfully');
        props.onRefresh();
      } else {
        setloader(false);
        Alert.alert('', 'Something went wrong');
        setmodalVisible(false);
      }
    }

    // console.log('res', res);
  };
  // const handleShare = async () => {
  //   if (Platform.OS == 'ios') {
  //     setShareloader(true);
  //     const res = await new _MyOrder().getPDFDetails(props?.orderNo);

  //     if (res) {
  //       const fileName = 'sales_order.pdf';

  //       const base64Data = res.pdf;
  //       const filePath = `${RNFetchBlob.fs.dirs.DocumentDir}/${fileName}`;
  //       await RNFetchBlob.fs.writeFile(filePath, base64Data, 'base64');

  //       const shareOptions = {
  //         title: 'Sales Order ',
  //         filename: `Sales Order `,
  //         subject: 'Sales Order ',
  //         // social: Share.Social.WHATSAPP,
  //         // whatsAppNumber: `91${mobileNo}`,
  //         type: 'application/pdf',
  //         url: `file://${filePath}`,
  //       };
  //       try {
  //         setShareloader(false);
  //         await Share.open(shareOptions);
  //       } catch (error) {
  //         setShareloader(false);
  //         console.log(error);
  //       }
  //     } else {
  //       setShareloader(false);
  //       Alert.alert('', 'Something went wrong');
  //     }
  //   } else {
  //     setShareloader(true);
  //     const res = await new _MyOrder().getPDFDetails(props?.orderNo);

  //     if (res) {
  //       const shareOptions = {
  //         title: 'Sales Order',
  //         filename: `${props?.companyName}_${props?.partyName}`,
  //         subject: 'Sales Order',
  //         social: Share.Social.WHATSAPP,
  //         whatsAppNumber: `91${props?.partyMobileNo}`,

  //         url: `data:application/pdf;base64,${res.pdf}`,
  //       };
  //       try {
  //         setShareloader(false);
  //         await Share.open(shareOptions);
  //       } catch (error) {
  //         setShareloader(false);
  //         console.log(error);
  //       }
  //     } else {
  //       setShareloader(false);
  //       Alert.alert('', 'Something went wrong');
  //     }
  //   }
  // };

  const handleShare = () => {
    setIsShareModalVisible(true);
  };

  const sharePDF = async (mobile = null) => {
    setShareloader(true);

    const res = await new _MyOrder().getPDFDetails(props?.orderNo);

    if (!res) {
      setShareloader(false);
      Alert.alert('', 'Something went wrong');
      return;
    }

    const fileName = 'sales_order.pdf';

    if (Platform.OS === 'ios') {
      const filePath = `${RNFetchBlob.fs.dirs.DocumentDir}/${fileName}`;
      await RNFetchBlob.fs.writeFile(filePath, res.pdf, 'base64');

      const shareOptions = {
        title: 'Sales Order',
        subject: 'Sales Order',
        type: 'application/pdf',
        url: `file://${filePath}`,
      };

      try {
        setShareloader(false);
        await Share.open(shareOptions);
      } catch (err) {
        setShareloader(false);
        console.log(err);
      }
    } else {
      if (mobile) {
        // Share directly to WhatsApp number
        const shareOptions = {
          title: 'Sales Order',
          subject: 'Sales Order',
          social: Share.Social.WHATSAPP,
          whatsAppNumber: `91${mobile}`,
          url: `data:application/pdf;base64,${res.pdf}`,
        };

        try {
          setShareloader(false);
          await Share.open(shareOptions);
        } catch (err) {
          setShareloader(false);
          console.log(err);
        }
      } else {
      
        const shareOptions = {
          title: 'Sales Order',
          subject: 'Sales Order',
          type: 'application/pdf',
          url: `data:application/pdf;base64,${res.pdf}`,
        };

        try {
          setShareloader(false);
          await Share.open(shareOptions);
        } catch (err) {
          setShareloader(false);
          console.log(err);
        }
      }
    }
  };

  const handleSaveShare = () => {
    if (shareType === 'same') {
      sharePDF(props?.partyMobileNo);
      setShareType(null)
    } else {
      sharePDF();
      setShareType(null);
    }

    setIsShareModalVisible(false);
  };

  // const shareCat = async () => {
  //   const shareOptions = {
  //     title: 'Sales Order',
  //     filename: `${companyName}_${partyName}`,
  //     subject: 'Sales Order',
  //     social: Share.Social.WHATSAPP,
  //     whatsAppNumber: `91${mobileNo}`,

  //     // message: `asd from asd has shared the below catalog for you to view via Garments Mantra, You can also view it on web from the link on the catalog.`,
  //     url: `data:application/pdf;base64,${values.params.pdf}`,
  //   };
  //   try {
  //     await Share.open(shareOptions);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const searchProduct = async search => {
    setorderNoList([]);
    setorderListLoading(true);
    setToorderNo(search);
    // setmodalVisible(false);

    if (search != '') {
      const res = await new _MyOrder().searchOrderNo(search);
      console.log('res', res);
      if (res) {
        setorderNoList(res);
      }
      setorderListVisible(true);
      setorderListLoading(false);
    } else {
      setorderListLoading(false);
      setorderListVisible(false);
    }
  };

  return (
    <View
      style={{position: 'relative'}}
      // onPress={() => {
      //   props.orderDetails(props.orderNo);
      // }}
    >
      <UI.Div mb={10}>
        <UI.Div style={style.body} o={5} bg="#fff">
          {viewLoader && (
            <View
              style={{
                width: '100%',
                // backgroundColor: 'rgba(0,0,0,0.1)',
                position: 'absolute',
                height: '100%',
                zIndex: 1,
                justifyContent: 'center',
              }}>
              <ActivityIndicator size="large" color="#067c99" />
            </View>
          )}

          {/* {cloneLoading && (
                <View style={style.loaderOverlay}>
                  <ActivityIndicator size="large" color="#067c99" />
                </View>
              )} */}

          <TouchableOpacity
            onPress={() => viewOrderHandler()}
            style={{padding: 10}}>
            <UI.Flex spaceb mt={5}>
              <UI.Text size={13} font={fonts.mm} color="#444">
                Order No : {props.salesOrderNo}
              </UI.Text>
              <UI.Text size={13} font={fonts.mm} color="#444">
                Ord. Qt.: {props.orderQty}
              </UI.Text>
            </UI.Flex>
            <UI.Flex spaceb mt={5}>
              <UI.Text size={13} font={fonts.mm} color="#444">
                Date :{' '}
                {DateUtility.YYMMtoDDMM(
                  DateUtility.ConverDate(props.orderDate),
                )}
              </UI.Text>

              {props.dispatchQty != 0 ? (
                <TouchableOpacity
                  onPress={() => {
                    props.dispatchDetails(props.orderNo, props.orderQty);
                  }}
                  removeMoveResponder
                  style={{
                    backgroundColor: colors.tute,
                    paddingLeft: 5,
                    paddingRight: 5,
                    paddingTop: 0,
                    paddingBottom: 2,
                    borderRadius: 10,
                  }}
                  activeOpacity={0.6}>
                  <UI.Text size={13} font={fonts.mm} color="#fff">
                    Dis. Qt.: {props.dispatchQty}
                  </UI.Text>
                </TouchableOpacity>
              ) : (
                <UI.Text size={13} font={fonts.mm} color="#555">
                  Dis. Qt.: {props.dispatchQty}
                </UI.Text>
              )}
            </UI.Flex>
            <UI.Flex spaceb mt={5}>
              <UI.Text size={13} font={fonts.mm} color="#444">
                Party Name: {props.partyName}
              </UI.Text>
            </UI.Flex>
          </TouchableOpacity>
          <UI.Div
            p={10}
            style={{
              borderTopWidth: 1,
              borderColor: colors.tute,
              flexDirection: 'row',
              justifyContent: 'space-between',
              flex: 1,
            }}>
            {props?.isComplete !== true && (
              <View
                style={{
                  flex: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                {loader ? (
                  <ActivityIndicator size={20} color={colors.tute} />
                ) : (
                  <TouchableOpacity
                    style={{flexDirection: 'row'}}
                    onPress={() => handleEdit()}>
                    <MaterialIcons name="edit" color={colors.tute} size={20} />
                    <Text
                      style={{
                        color: colors.tute,
                        fontSize: 13,
                        fontWeight: '700',
                      }}>
                      Edit
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}

            {!props?.isCustomer && (
              <View
                style={{
                  flex: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRightWidth: 1,
                  borderLeftWidth: props?.isComplete !== true ? 1 : 0,
                  borderColor: colors.tute,
                }}>
                <TouchableOpacity
                  style={{flexDirection: 'row'}}
                  onPress={() => handleClone()}>
                  <FontAwesome name="clone" color={colors.tute} size={20} />
                  <Text
                    style={{
                      color: colors.tute,
                      fontSize: 13,
                      fontWeight: '700',
                      marginLeft: 5,
                    }}>
                    Clone
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {/* party wise clone design implementation */}
            <Modal
              visible={isCloneModalVisible}
              transparent
              animationType="fade"
              onRequestClose={() => setIsCloneModalVisible(false)}>
              <View style={style.cloneModalOverlay}>
                <View style={style.cloneModalContainer}>
                  <Text style={style.cloneModalTitle}>Choose Clone Type</Text>

                  {/* Option 1: Same Party */}
                  <TouchableOpacity
                    style={style.cloneModalRadioRow}
                    onPress={() => setCloneType('same')}>
                    <View style={style.cloneModalRadioCircle}>
                      {cloneType === 'same' && (
                        <View style={style.cloneModalRadioSelected} />
                      )}
                    </View>
                    <Text style={style.cloneModalRadioLabel}>
                      Clone to Same Party
                    </Text>
                  </TouchableOpacity>

                  {/* Option 2: Different Party */}
                  <TouchableOpacity
                    style={style.cloneModalRadioRow}
                    onPress={() => {
                      setCloneType('different');
                    }}>
                    <View style={style.cloneModalRadioCircle}>
                      {cloneType === 'different' && (
                        <View style={style.cloneModalRadioSelected} />
                      )}
                    </View>
                    <Text style={style.cloneModalRadioLabel}>
                      Clone to Different Party
                    </Text>
                  </TouchableOpacity>

                  {/* Autocomplete input field shown if different party is selected */}
                  {cloneType === 'different' && (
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
                        onChangeText={value => {
                          RESPONSE_ID = RESPONSE_ID + 1;
                          searchParty(value, RESPONSE_ID);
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
                        isVisible={isPartyListVisible}
                        data={partyList}
                        item={item => (
                          <TouchableOpacity
                            style={{padding: 10}}
                            onPress={() => {
                              Keyboard.dismiss();
                              setIsPartyListVisible(false);
                              setPartyName(item.name);
                              setPartyID(item.id);
                              setmobileNo(item.mobile);
                              //  console.log('Selected Party:', item);
                            }}>
                            <UI.Text
                              size={14}
                              font={fonts.mm}
                              color={colors.violet}>
                              {item.name}
                            </UI.Text>
                          </TouchableOpacity>
                        )}
                      />
                    </>
                  )}

                  {/* Buttons */}
                  <View style={style.cloneModalButtonContainer}>
                    <TouchableOpacity
                      style={style.cloneModalButtonSave}
                      onPress={handleSaveClone}>
                      <Text style={style.cloneModalButtonText}>Save</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={style.cloneModalButtonCancel}
                      onPress={() => setIsCloneModalVisible(false)}>
                      <Text style={style.cloneModalButtonText}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>

            {props?.isComplete !== true
              ? !props?.isCustomer && (
                  <View
                    style={{
                      flex: 5,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <TouchableOpacity
                      style={{flexDirection: 'row'}}
                      onPress={() => handleMerge()}>
                      <MaterialCommunityIcons
                        name="merge"
                        color={colors.tute}
                        size={20}
                      />
                      <Text
                        style={{
                          color: colors.tute,
                          fontSize: 13,
                          fontWeight: '700',
                        }}>
                        Merge
                      </Text>
                    </TouchableOpacity>
                  </View>
                )
              : ''}
            <View
              style={{
                flex: 5,
                justifyContent: 'center',
                alignItems: 'center',
                borderLeftWidth: props?.isComplete !== true ? 1 : 0,
                borderColor: colors.tute,
              }}>
              {shareloader ? (
                <ActivityIndicator size={20} color={colors.tute} />
              ) : (
                <TouchableOpacity
                  style={{flexDirection: 'row'}}
                  onPress={() => handleShare()}>
                  <MaterialIcons name="share" color={colors.tute} size={20} />

                  <Text
                    style={{
                      color: colors.tute,
                      fontSize: 13,
                      fontWeight: '700',
                    }}>
                    Share
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            {/* person wise share implementation */}
            <Modal
              visible={isShareModalVisible}
              transparent
              animationType="fade"
              onRequestClose={() => setIsShareModalVisible(false)}>
              <View style={style.cloneModalOverlay}>
                <View style={style.cloneModalContainer}>
                  <Text style={style.cloneModalTitle}>Choose Share Option</Text>

                  {/* Option 1: Same  */}
                  <TouchableOpacity
                    style={style.cloneModalRadioRow}
                    onPress={() => setShareType('same')}>
                    <View style={style.cloneModalRadioCircle}>
                      {shareType === 'same' && (
                        <View style={style.cloneModalRadioSelected} />
                      )}
                    </View>
                    <Text style={style.cloneModalRadioLabel}>
                      Share to Same Person
                    </Text>
                  </TouchableOpacity>

                  {/* Option 2: Different Party */}
                  <TouchableOpacity
                    style={style.cloneModalRadioRow}
                    onPress={() => {
                      setShareType('different');
                    }}>
                    <View style={style.cloneModalRadioCircle}>
                      {shareType === 'different' && (
                        <View style={style.cloneModalRadioSelected} />
                      )}
                    </View>
                    <Text style={style.cloneModalRadioLabel}>
                      Share to Different Person
                    </Text>
                  </TouchableOpacity>

                  {/* Buttons */}
                  <View style={style.cloneModalButtonContainer}>
                    <TouchableOpacity
                      style={style.cloneModalButtonSave}
                      onPress={handleSaveShare}>
                      <Text style={style.cloneModalButtonText}>OK</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={style.cloneModalButtonCancel}
                      onPress={() => setIsShareModalVisible(false)}>
                      <Text style={style.cloneModalButtonText}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
          </UI.Div>
        </UI.Div>
      </UI.Div>

      <View style={style.centeredView}>
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setmodalVisible(false);
          }}>
          <View style={style.centeredView}>
            <View style={style.modalView}>
              <TouchableOpacity
                style={{alignSelf: 'flex-end', marginBottom: '5%'}}
                onPress={() => {
                  setmodalVisible(false);
                  setToorderNo('');
                  setToOrderID('');
                }}>
                <MaterialCommunityIcons
                  name="close-circle-outline"
                  size={30}
                  color={colors.tute}
                />
              </TouchableOpacity>
              <View
                style={{
                  backgroundColor: '#fff',
                  padding: 15,
                  marginTop: '5%',
                  borderRadius: 15,
                  elevation: 5,
                  width: '90%',
                }}>
                <UI.InputBlue
                  placeholder="From Order no"
                  icontype="a"
                  icon="user"
                  value={fromOrderNo}
                  // onChangeText={(value) => {
                  //   searchProduct(value);
                  // }}
                />
              </View>
              <View
                style={{
                  backgroundColor: '#fff',
                  padding: 10,
                  marginTop: '15%',
                  borderRadius: 15,
                  elevation: 5,
                  width: '90%',
                }}>
                <UI.InputBlue
                  placeholder="To Order no"
                  icontype="a"
                  icon="user"
                  value={toOrderNo}
                  onChangeText={value => {
                    setToorderNo('');
                    setToOrderID('');
                    searchProduct(value);
                  }}
                />
                <View style={{marginTop: '5%'}}>
                  {orderListLoading && (
                    <ActivityIndicator
                      size={15}
                      // style={[
                      //   styles.partyLoading,
                      //   partyLoading !== true ? {opacity: 0} : null,
                      // ]}
                      color={colors.violet}
                    />
                  )}
                </View>
                <AutoCompleteOrderNo
                  style={style.autoCompleate}
                  isVisible={orderListVisible}
                  data={orderNoList}
                  item={item => {
                    return (
                      <TouchableOpacity
                        style={{padding: 10}}
                        onPress={() => {
                          setorderListVisible(false);
                          setToorderNo(item.name);
                          setToOrderID(item.id);
                          // setQrdata(item.qrData);
                          // setProductID(item.id);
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
              <TouchableOpacity
                style={style.button}
                onPress={() => handleMergeSubmit()}>
                {loader ? (
                  <ActivityIndicator size={20} color={'#fff'} />
                ) : (
                  <Text style={style.textStyle}>Submit</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>

      <AddPartyModal
        hideModal={hidePartyModal}
        showModal={showPartyModal}
        // date={expDate}
        navigation={navigation}
      />
    </View>
  );
};

const style = StyleSheet.create({
  body: {
    borderColor: colors.tute,
    borderWidth: 1,
  },
  name: {
    borderBottomColor: colors.blue,
    borderBottomWidth: 1,
    marginBottom: 5,
  },

  modalView: {
    marginTop: '30%',
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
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
  button: {
    borderRadius: 20,
    padding: 15,
    width: '40%',
    elevation: 2,
    backgroundColor: colors.tute,
    marginTop: '10%',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  autoCompleate: {
    backgroundColor: '#fff',
    marginBottom: 0,
    maxHeight: 350,
    elevation: 3,
    // position: 'absolute',
    // top: 110, // Adjust this to position dropdown just below the input
    // left: 20,
    // right: 20,
    // backgroundColor: '#fff',
    // borderRadius: 6,
    // elevation: 6, // Android shadow
    // shadowColor: '#000', // iOS shadow
    // shadowOffset: {width: 0, height: 2},
    // shadowOpacity: 0.1,
    // shadowRadius: 6,
    // zIndex: 9999,
  },

  // party wise clone Modal -- style

  cloneModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    position: 'relative',
  },
  cloneModalContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 320,
    elevation: 5,
  },
  cloneModalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#6c757d',
  },
  cloneModalRadioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  cloneModalRadioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#999',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  cloneModalRadioSelected: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#1180df',
  },
  cloneModalRadioLabel: {
    fontSize: 14,
    color: '#6c757d',
  },
  cloneModalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
  },
  cloneModalButtonSave: {
    backgroundColor: '#1180df',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  // cloneModalButtonSave: {
  //   backgroundColor: '#1180df',
  //   paddingHorizontal: 20,
  //   paddingVertical: 4,
  //   bottom: 5,
  //   display: 'flex',
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   borderRadius: 20,
  //   position: 'relative',
  //   zIndex: 99,
  // },
  cloneModalButtonCancel: {
    backgroundColor: '#6c757d',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  cloneModalButtonText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },

  partyLoading: {
    position: 'absolute',
    left: 40,
    bottom: 90,
    zIndex: 9,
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
  // loaderOverlay: {
  //   position: 'absolute',
  //   top: 0,
  //   left: 0,
  //   height: '100%',
  //   width: '100%',
  //   backgroundColor: 'rgba(0,0,0,0.2)',
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   zIndex: 10,
  // },
});

export default Item;
