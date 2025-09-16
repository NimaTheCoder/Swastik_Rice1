import {
  View,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import React from 'react';
import * as UI from '../components/UI/UI';
import AutoCompleate from '../components/UI/AutoCompleate';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {colors, fonts} from '../components/Design';
import {useState} from 'react';
import AutoCompleteDesignNo from '../components/UI/AutoCompleteDesignNo';
import {useRef} from 'react';
import _Party from '../../BAL/_Party';
import {useEffect} from 'react';
import uuid from 'react-native-uuid';
import _LayoutScanner from '../components/_layoutScanner';
import Tools from '../components/UI/Tools';
import {useSelector} from 'react-redux';
import {viewDom} from '../../baseurl';

const ChooseDesignForPacking = props => {
  const {allPendingDesign} = useSelector(state => state.packing);

  const debounceTimer = useRef(null);
  const toolsRef = useRef();
  const action = useRef(new _Party()).current;
  const [designNo, setdesignNo] = useState();
  const [productList, setProductList] = useState([]);
  const [productLoading, setProductLoading] = useState(false);
  const [productListVisible, setIsProductListVisible] = useState();
  const [ProductName, setProductName] = useState();
  const [qrdata, setQrdata] = useState();

  // const searchProduct = async search => {
  //   setProductList([]);
  //   setProductLoading(true);
  //   setProductName(search);
  //   setIsProductListVisible(false);

  //   if (search != '') {
  //     const res = await action.searchProduct(search);
  //     if (res) {
  //       setProductList(res);
  //     }
  //     setIsProductListVisible(true);
  //     setProductLoading(false);
  //   } else {
  //     setProductLoading(false);
  //     setIsProductListVisible(false);
  //   }
  // };

  const searchProduct = async value => {
    setProductList([]);
    setProductLoading(true);
    setProductName(value);
    setIsProductListVisible(false);

    if (value?.trim()?.length > 1) {
      const response = await action.searchProduct(value);

      if (response.length > 0) {
        setProductList(response);
        setIsProductListVisible(true);
      } else {
        console.log('response---> true', response?.length);
        setIsProductListVisible(true);
      }
      setProductLoading(false);
    } else {
      setIsProductListVisible(false);
      setProductLoading(false);
    }
  };

  const handleTextChange = value => {
    setProductName(value);

    // Clear the previous timer if input changes
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Set a new timer
    debounceTimer.current = setTimeout(() => {
      searchProduct(value);
    }, 500); // 500ms ka delay
  };

  const handleSubmit = () => {
    if (qrdata) {
      console.log('qrdata', qrdata);
      const values = qrdata?.split('::');

      console.log('values', values);

      const finalArray = {
        id: uuid.v4(),
        productID: values[0].trim(),
        designNo: values[1].trim(),
        name: values[1],
        // sizeIDs: [`${values[3]}`],
        sizes: values[3].split(','),
        mrp: [`${values[4]}`],
        colors: values[6].split(','),
        // quantity: values[5] === '' ? ['0'] : [`${values[5].trim()}`],
        autoFocus: values[5] === '' ? true : false,
        openModal: true,
      };

      console.log('finalArray', finalArray);

      setProductName(null);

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
                props.navigation.navigate('AllOrderPacking', {
                  openModal: true,
                  // updateS: updateS,
                  scanData: finalArray,
                });
              },
            },
          ],
        );
      } else {
        props.navigation.navigate('AllOrderPacking', {
          openModal: true,
          // updateS: updateS,
          scanData: finalArray,
        });
      }
    } else {
      Alert.alert('', 'Please fill any product');
    }
    setQrdata(null);
  };

  return (
    <_LayoutScanner
      title="Scan Using Design No "
      goBack={props.navigation.goBack}>
      <View style={{padding: 10}}>
        <View
          style={{
            backgroundColor: '#fff',
            padding: 10,
            marginTop: '5%',
            borderRadius: 15,
            elevation: 5,
          }}>
          <UI.InputBlue
            placeholder="Design name"
            icontype="a"
            icon="user"
            value={ProductName}
            onChangeText={value => handleTextChange(value)}
          />
          <View style={{marginTop: '5%'}}>
            {productLoading && (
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

          <AutoCompleteDesignNo
            style={styles.autoCompleate}
            isVisible={productListVisible}
            data={productList}
            item={item => {
              return (
                <TouchableOpacity
                  style={{
                    padding: 10,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                  }}
                  onPress={() => {
                    setIsProductListVisible(false);
                    setProductName(item.name);
                    setQrdata(item.qrData);
                    // setProductID(item.id);
                  }}>
                  <UI.Div width="90%">
                    <UI.Text size={16} font={fonts.mm} color={colors.violet}>
                      {item.name}
                    </UI.Text>
                  </UI.Div>
                  <UI.Div width="10%">
                    {item.productImage == null ? (
                      <Image
                        style={{width: 40, height: 40}}
                        source={require('../assets/images.png')}
                      />
                    ) : (
                      <Image
                        style={{width: 40, height: 40}}
                        source={{
                          uri: `${item.productImage}`,
                        }}
                      />
                    )}
                  </UI.Div>
                </TouchableOpacity>
              );
            }}
          />
        </View>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '15%',
          }}>
          <TouchableOpacity
            style={{
              backgroundColor: colors.violet,
              padding: 15,
              width: '45%',
              borderRadius: 15,
              elevation: 5,
            }}
            onPress={() => handleSubmit()}>
            <UI.Text bold style={{textAlign: 'center'}} color="#fff">
              Submit
            </UI.Text>
          </TouchableOpacity>
        </View>
      </View>
    </_LayoutScanner>
  );
};

export default ChooseDesignForPacking;

const styles = StyleSheet.create({
  partyLoading: {
    position: 'absolute',
    left: 32,
    top: 25,
    zIndex: 9,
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
  autoCompleate: {
    backgroundColor: '#fff',
    marginBottom: 0,
    maxHeight: 350,
    elevation: 3,
  },
});
