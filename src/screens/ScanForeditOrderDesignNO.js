import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
  Keyboard,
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
import {viewDom} from '../../baseurl';

const ScanForeditOrderDesignNO = props => {
  const action = useRef(new _Party()).current;
  const [designNo, setdesignNo] = useState();
  const [productList, setproductList] = useState([]);
  const [productLoading, setProductLoading] = useState(false);
  const [productListVisible, setIsProductListVisible] = useState();
  const [ProductName, setProductName] = useState();
  const [qrdata, setQrdata] = useState();

  console.log('props=-=-=->>', props);

  const searchProduct = async search => {
    setproductList([]);
    setProductLoading(true);
    setProductName(search);
    setIsProductListVisible(false);

    if (search != '') {
      const res = await action.searchProduct(search);
      if (res) {
        setproductList(res);
      }
      setIsProductListVisible(true);
      setProductLoading(false);
    } else {
      setProductLoading(false);
      setIsProductListVisible(false);
    }
  };

  const handleSubmit = () => {
    if (qrdata) {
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
      };

      setProductName(null);
      props.navigation.navigate('CartPage', {
        catalogList: [],
        updateState: true,
        // updateS: updateS,
        scanData: [finalArray],
        orderDta: props.route.params?.orderDta,
        productDta: props.route.params?.productDta,
      });
    } else {
      Alert.alert('', 'Please fill any product');
    }
    setQrdata(null);
  };

  return (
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
          onChangeText={value => {
            searchProduct(value);
          }}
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
                  Keyboard.dismiss();
                  setIsProductListVisible(false);
                  setProductName(item.name);
                  setQrdata(item.qrData);
                  // setProductID(item.id);
                }}>
                <UI.Div width="90%">
                  <UI.Text size={14} font={fonts.mm} color={colors.violet}>
                    {item.name}
                  </UI.Text>
                </UI.Div>
                <UI.Div width="10%">
                  {item.productImage == null ? (
                    <Image
                      style={{width: 35, height: 35}}
                      source={require('../assets/images.png')}
                    />
                  ) : (
                    <Image
                      style={{width: 35, height: 35}}
                      source={{
                        uri: `${viewDom.stageUrl}${item.productImage}`,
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
          <Text style={{textAlign: 'center'}}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ScanForeditOrderDesignNO;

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
