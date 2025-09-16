import React, {useContext, useRef, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import _Layout from '../components/_Layout';
import Tools from '../components/UI/Tools';
import {useEffect} from 'react';
import GlobalContext from '../context/GlobalContext';
import {GlobalState} from '../context/GlobalState';
import {Date as DateUtility, General as Utility} from '../utility/Utility';
import _Order from '../../BAL/_Order';
import * as UI from '../components/UI/UI';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {viewDom} from '../../baseurl';
import ImagePicker from 'react-native-image-crop-picker';
import {colors} from '../components/Design';

const ALlOrders = props => {
  const toolsRef = useRef();
  const action = useRef(new _Order()).current;
  const [cartCount, setCartCount] = useState(0);
  const [isCustomer, setIsCustomer] = useState(false);
  const [partyID, setPartyID] = useState(null);
  const [allDesign, setAllDesign] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0.0);
  const globalContext = useContext(GlobalContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [formDataId, setFormDataId] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const focused = props.navigation.addListener('focus', async () => {
      setAllDesign([]);
      let count = globalContext.getCartCount();
      const response = globalContext.getSelectedCatalogueList();
      let totalPrice = 0.0;
      if (response.length > 0) {
        totalPrice = Utility.updateAmount(response);
      }
      const CRD = await globalContext.getUCRD();
      if (CRD.ISCUSTOMER == true) {
        setPartyID(CRD.USERID == undefined ? null : CRD.USERID);
        setIsCustomer(true);
        setCartCount(count);
        setTotalPrice(totalPrice);
      } else {
        setCartCount(count);
        setTotalPrice(totalPrice);
      }
      setLoading(true);
      const allOrders = await action.getAllOrders();

      setAllDesign(allOrders);
      setLoading(false);
    });

    const blur = props.navigation.addListener('blur', () => {
      setCartCount(0);
      // setShowModal(false);
      // setIsDatePickerVisible(false);
      // setExpDate(DateUtility.getTodayString());
      // setPartyName('');
      // setPartyID(null);
      // setPartyList([]);
      // setTotalPrice(0.0);
    });

    return () => {
      focused();
      blur();
    };
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    // setLoading(true);
    const allOrders = await action.getAllOrders();
    if (allOrders) {
      setAllDesign(allOrders);
    }
    setRefreshing(false);
    // setLoading(false);
  };

  const uploadImage = async item => {
    console.log('item', item);
    setModalVisible(true);
    setFormDataId(item.id);
  };

  const openGlary = () => {
    // ImagePicker.openPicker({
    //   width: 300,
    //   height: 400,
    //   cropping: true,
    //   includeBase64: true,
    // })
    //   .then(async image => {
    //     setModalVisible(false);
    //     const data = {
    //       ID: formDataId,
    //       Image: image.data,
    //     };
    //     const updateDesign = await action.updateDesignImage(data);
    //     console.log('updateDesign', updateDesign);
    //     setFormDataId(null);
    //     setLoading(true);
    //     const allOrders = await action.getAllOrders();
    //     setAllDesign(allOrders);
    //     setLoading(false);
    //   })
    //   .catch(err => {
    //     setModalVisible(false);
    //     console.log('err', err);
    //   });
  };
  const takeAPhoto = () => {
    // ImagePicker.openCamera({
    //   width: 300,
    //   height: 400,
    //   cropping: true,
    //   includeBase64: true,
    // })
    //   .then(async image => {
    //     setModalVisible(false);
    //     const data = {
    //       ID: formDataId,
    //       Image: image.data,
    //     };
    //     const updateDesign = await action.updateDesignImage(data);
    //     console.log('updateDesign', updateDesign);
    //     setFormDataId(null);
    //     setLoading(true);
    //     const allOrders = await action.getAllOrders();
    //     setAllDesign(allOrders);
    //     setLoading(false);
    //   })
    //   .catch(err => {
    //     setModalVisible(false);
    //   });
  };

  return (
    <_Layout
      tools={<Tools ref={toolsRef} />}
      title="All Designs"
      cartCount={cartCount}
      {...props}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <View
          style={{
            width: '95%',
            justifyContent: 'center',
            marginLeft: 'auto',
            paddingTop: 10,
            marginRight: 'auto',
          }}>
          <View>
            {loading ? (
              <View
                style={{
                  height: 500,
                  flex: 1,
                  justifyContent: 'center',
                }}>
                <ActivityIndicator
                  size={'large'}
                  // style={[
                  //   styles.partyLoading,
                  //   partyLoading !== true ? {opacity: 0} : null,
                  // ]}
                  color={colors.violet}
                />
              </View>
            ) : (
              <FlatList
                data={allDesign}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item}) => (
                  <View
                    style={{
                      flexDirection: 'row',
                      marginBottom: 20,
                      padding: 10,
                      backgroundColor: '#fff',
                      elevation: 4,
                      width: '100%',
                      borderRadius: 3,
                      justifyContent: 'space-between',
                    }}>
                    <View style={{}}>
                      <View style={{flexDirection: 'row'}}>
                        <Text style={{color: '#000', fontWeight: 'bold'}}>
                          Design No :{' '}
                        </Text>
                        <Text style={{color: '#000'}}>{item.designNo}</Text>
                      </View>
                      <UI.Div style={{flexDirection: 'row'}}>
                        <Text style={{color: '#000', fontWeight: 'bold'}}>
                          Name :{' '}
                        </Text>
                        <Text style={{color: '#000'}}>{item.name}</Text>
                      </UI.Div>
                      <UI.Div mt={6}>
                        <Text
                          style={{
                            width: 70,
                            borderRadius: 6,
                            textAlign: 'center',
                            elevation: 2,
                            paddingVertical: 4,
                            color: item.isActive ? '#052e16' : '#be123c',
                            fontWeight: 'bold',
                            backgroundColor: item.isActive
                              ? '#86efac'
                              : '#fecdd3',
                            display: 'flex',
                          }}>
                          {item.isActive ? 'Active' : 'Inactive'}
                        </Text>
                      </UI.Div>
                    </View>
                    <View
                      style={{justifyContent: 'center', alignItems: 'center'}}>
                      <Image
                        source={{
                          uri: `${viewDom.stageUrl}/${item.smallThumbnail}`,
                        }}
                        style={{width: 50, height: 50}}
                      />
                      <TouchableOpacity
                        onPress={() => uploadImage(item)}
                        style={{
                          backgroundColor: '#fff',
                          justifyContent: 'center',
                          alignItems: 'center',
                          elevation: 5,
                          borderRadius: 10,
                          padding: 10,
                          marginTop: 10,
                        }}>
                        <Text style={{fontSize: 10}}>Re-upload</Text>
                        <MaterialCommunityIcons
                          name="file-upload-outline"
                          color="#000"
                          size={18}
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
              />
            )}
          </View>
        </View>
      </ScrollView>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.centeredView}>
          <UI.Div width="100%" style={styles.modalView}>
            {/* <Gradient> */}
            <UI.Container width="80%" ml mr pb={30} pt={10}>
              <TouchableOpacity
                style={{marginVertical: 6, padding: 10}}
                onPress={() => {
                  setModalVisible(!modalVisible);
                }}>
                <UI.Text bold size={14} center color={'#067c99'}>
                  Close
                </UI.Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => openGlary()}
                style={{
                  marginBottom: 8,
                  borderRadius: 10,
                  backgroundColor: '#067c99',
                  padding: 10,
                  height: 40,
                }}
                activeOpacity={0.6}>
                <UI.Text center color="#fff">
                  Select Image
                </UI.Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => takeAPhoto()}
                activeOpacity={0.6}
                style={{
                  marginBottom: 8,
                  borderRadius: 10,
                  backgroundColor: '#067c99',
                  padding: 10,
                  height: 40,
                }}>
                <UI.Text center color="#fff">
                  Take a Photo
                </UI.Text>
              </TouchableOpacity>
            </UI.Container>
          </UI.Div>
        </View>
      </Modal>
    </_Layout>
  );
};

export default ALlOrders;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  modalView: {
    position: 'absolute',
    //  height: 200,
    backgroundColor: '#fff',
    bottom: 0,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    marginTop: 60,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  inputStyle: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 6,
  },
});
