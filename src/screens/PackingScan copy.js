import React, {useEffect, useState} from 'react';
import {
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import {Container, Text} from '../components/UI/UI';
import QRCodeScanner from 'react-native-qrcode-scanner';
import Toast from 'react-native-simple-toast';
import uuid from 'react-native-uuid';
import _LayoutScanner from '../components/_layoutScanner';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const PackingScan = props => {
  const {allPendingDesign} = useSelector(state => state.packing);

  const navigation = useNavigation();
  const [isShow, setIsShow] = useState(true);
  const [data, setData] = useState();

  useEffect(() => {
    Toast.show('Hold your device over the QR code', Toast.LONG, Toast.TOP, [
      'UIAlertController',
    ]);
  }, []);

  const onSuccess = async e => {
    // setIsShow(false);
    console.log('e scan', e?.data);
    const values = e.data.split('::');
    console.log('values =======>', values);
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
      openModal: true,
    };

    const designExists = allPendingDesign.some(
      item => item.designno.trim() === finalArray.designNo.trim(),
    );

    if (!designExists) {
      Alert.alert(
        '',
        'This design is not in your order, are you sure you want to proceed with this design ',
        [
          {
            text: 'Cancel',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
          {
            text: 'OK',
            onPress: () => {
              navigation.navigate('AllOrderPacking', {
                openModal: true,
                // updateS: updateS,
                scanData: finalArray,
              });
            },
          },
        ],
      );
    } else {
      navigation.navigate('AllOrderPacking', {
        openModal: true,
        // updateS: updateS,
        scanData: finalArray,
      });
    }
  };

  useEffect(() => {
    setIsShow(true);
  }, []);

  return (
    <View style={styles.scrollViewStyle}>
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
            onPress={() => navigation.navigate('ChooseDesignForPacking')}>
            <Text style={{fontSize: 16, color: '#fff', fontWeight: '700'}}>
              Choose Design name
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
};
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

export default PackingScan;
