import {
  View,
  Text,
  ImageBackground,
  StatusBar,
  StyleSheet,
  Alert,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import QRCodeScanner from 'react-native-qrcode-scanner';
import Toast from 'react-native-simple-toast';
import {useNavigationState, useRoute} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import _LayoutScanner from '../components/_layoutScanner';
import Tools from '../components/UI/Tools';
import uuid from 'react-native-uuid';
import {useDispatch, useSelector} from 'react-redux';
import {addCart} from '../redux/reducerSlice/CartSlice';

import _Scan from '../../BAL/_Scan';
import {addPartyName} from '../redux/reducerSlice/SampleSlice';
import {colors} from '../components/Design';

export default function ScanForEditOrder(props) {
  console.log(props, 'prs=-=-=-->>>');
  const disPatch = useDispatch();
  const values = useRoute();
  const {cartItems} = useSelector(state => state.cartsItems);
  //  const toolsRef = useRef()
  const [catalogList, setCatagorylist] = useState([]);
  const [newState, setNewState] = useState({});

  const [updateS, setUpdateState] = useState('');

  const [data, setData] = useState();
  const [isShow, setIsShow] = useState(true);

  useEffect(() => {
    Toast.show('Hold your device over the QR code', Toast.LONG, [
      'UIAlertController',
    ]);
  }, []);

  // console.log("values scan u1=>", values.params.partyID, values.params.partyName, values.params.expDate)

  useEffect(() => {
    setIsShow(true);

    // setData({
    //   partyID: values.params.partyID,
    //   partyName: values.params.partyName,
    //   expDate: values.params.expDate,
    //   isEmthy: values.params.isEmthy,
    // });

    // if (JSON.parse(emptyArrhy) == true ) {
    //   setCatagorylist([])
    // }else if(JSON.parse(emptyArrhy) === null){

    // }

    setUpdateState(values.params.updateState);
    if (values.params.isEmthy == true) {
      setCatagorylist([]);
    } else {
      setCatagorylist(values.params.cartDetails);
    }
  }, [values]);

  useEffect(() => {
    setIsShow(true);
  }, []);

  const onSuccess = async e => {
    setIsShow(false);
    const values = e.data.split('::');

    // 4126 :: HS 0294 :: Dress :: 48 :: 250.00 :: 6 :: M
    // 6169 :: BK-SB-UP-SL-1803-1222 :: SANDO :: 9-10Y, 11-12Y, 13-14Y, 15-16Y::0.00 ::  :: L.GREEN, ASH GREY, BROWN, BUTTER, COFFEE
    const finalArray = {
      id: uuid.v4(),
      productID: values[0].trim(),
      designNo: values[1].trim(),
      name: values[1],
      // sizeIDs: [`${values[3]}`],
      sizes: values[3].trim().split(','),
      mrp: [`${values[4]}`],
      colors: values[6].split(','),
      // quantity: values[5] === '' ? ['0'] : [`${values[5].trim()}`],
      autoFocus: values[5] === '' ? true : false,
    };
    const checkData = await new _Scan().getCheckedData(finalArray.productID);
    if (!checkData) {
      Alert.alert('The product is inactive');
      // props.navigation.navigate('CreateNewOrder');
    } else {
      setNewState(finalArray);
      // disPatch(addCart(finalArray));
      props.navigation.navigate('CartPage', {
        catalogList: [],
        updateState: true,
        updateS: updateS,
        scanData: [finalArray],
        orderDta: props.route.params?.orderDta,
        productDta: props.route.params?.productDta,
      });
    }
    console.log('checkData', checkData);
    // setTimeout(() => {
    //   setIsShow(true);
    // }, 2000);

    // setTimeout(async () => {

    // await AsyncStorage.setItem('userOnner', JSON.stringify(data));
    // }, 1000);
  };

  // useEffect(() => {
  //   if (Object.values(newState).length > 0) {
  //     setCatagorylist([...catalogList, newState]);
  //     props.navigation.navigate('CartsAllProducts', {
  //       catalogList: [...catalogList, newState],
  //       updateState: true,
  //       updateS: updateS,
  //     });
  //   } else {
  //     // console.log("newState",newState)
  //   }
  // }, [newState]);

  // console.log(" setIsShow====>", isShow)
  return (
    <_LayoutScanner title="Scan" goBack={props.navigation.goBack}>
      <View style={styles.scrollViewStyle}>
        <StatusBar />
        {/* <Loader loading={qrLoading} /> */}
        <ImageBackground
          source={require('../assets/shoppingBackground.jpg')}
          resizeMode="cover"
          style={styles.container}>
          {isShow && (
            <QRCodeScanner
              reactivate={true}
              showMarker={true}
              ref={node => {
                scanner = node;
              }}
              onRead={onSuccess}
            />
          )}
          <View style={{marginBottom: '10%'}}>
            <TouchableOpacity
              style={{
                backgroundColor: '#2ECC71',
                padding: 10,
                borderRadius: 10,
                elevation: 5,
              }}
              onPress={() =>
                props.navigation.navigate('ScanForEditDesignNo', {
                  orderDta: props.route.params?.orderDta,
                  productDta: props.route.params?.productDta,
                })
              }>
              <Text style={{fontSize: 16, color: '#fff', fontWeight: '700'}}>
                Choose Design name
              </Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>
    </_LayoutScanner>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  scrollViewStyle: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
});
