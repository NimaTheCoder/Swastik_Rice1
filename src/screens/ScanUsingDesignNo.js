import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
  Keyboard,
  ScrollView,
  FlatList,
  Platform,
} from 'react-native';
import React from 'react';
import * as UI from '../components/UI/UI';
import AutoCompleate from '../components/UI/AutoCompleate';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {colors, fonts, images} from '../components/Design';
import {useState} from 'react';
import AutoCompleteDesignNo from '../components/UI/AutoCompleteDesignNo';
import {useRef} from 'react';
import _Party from '../../BAL/_Party';
import _Catalogue from '../../BAL/_Catalogue';

import {useEffect} from 'react';
import uuid from 'react-native-uuid';
import _LayoutScanner from '../components/_layoutScanner';
import Tools from '../components/UI/Tools';
import _Scan from '../../BAL/_Scan';
import {baseUrl, viewDom} from '../../baseurl';
import ImageFallback from '../components/ImageFallback';
import {useIsFocused} from '@react-navigation/native';

const ScanUsingDesignNo = props => {
  const toolsRef = useRef();
  const isFocused = useIsFocused();
  const action = useRef(new _Party()).current;
  const actionTow = useRef(new _Catalogue()).current;
  const [designNo, setdesignNo] = useState();
  const [productList, setproductList] = useState([]);
  const [productLoading, setProductLoading] = useState(false);
  const [productListVisible, setIsProductListVisible] = useState();
  const [ProductName, setProductName] = useState();
  const [qrdata, setQrdata] = useState();

  // console.log('props=-=-=->>',  ,);

  const [catalogList, setCatalogList] = useState([]);
  const [filterCatalogList, setFilterCatalogList] = useState([]);

  const searchProduct = async search => {
    if (search?.trim().length < 2) {
      setproductList([]);
      setProductLoading(false);
      setProductName(search);
      return;
    }

    setproductList([]);
    setProductLoading(true);
    setProductName(search);
    setIsProductListVisible(false);

    if (search != '') {
      const res = await action.searchProduct(search);
      const filteredData = catalogList.filter(item =>
        item.designNo.toLowerCase().includes(search.toLowerCase()),
      );

      setFilterCatalogList(filteredData);

      if (res) {
        setproductList(res);
      }
      setIsProductListVisible(true);
      setProductLoading(false);
    } else {
      setFilterCatalogList(catalogList);
      setProductLoading(false);
      setIsProductListVisible(false);
    }
  };
  useEffect(() => {
    setProductName(null);
    setproductList([]);
    getAllCatalog();
  }, [isFocused]);

  const handleSubmit = async () => {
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

      const colors = await new _Scan().getColorData(finalArray.productID);

      props.navigation.navigate('CartsAllProducts', {
        catalogList: [],
        updateState: true,
        // updateS: updateS,
        scanData: [{...finalArray, numColors: colors ? colors.numColors : 0}],
        // scanData: {...finalArray, numColors: colors ? colors.numColors : 0}
      });
    } else {
      Alert.alert('', 'Please fill any product');
    }
    setQrdata(null);
  };

  const getAllCatalog = async () => {
    const res = await actionTow.getCatalogueList({
      SubAttributeList: null,
      PriceList: null,
    });
    if (res) {
      setCatalogList(res);
      setFilterCatalogList(res);
    }
  };

  const CatalogueItem = props => {
    return (
      <UI.Div style={styles.productBox}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            // this.props.catalogueDetails(this.props.productID);
          }}
          style={{zIndex: 1}}>
          {props.masterImage != null ? (
            <Image
              source={{uri: props.masterImage}}
              style={styles.productImage}
            />
          ) : (
            <Image source={images.NoImage} style={styles.productImage}></Image>
          )}
        </TouchableOpacity>
        <UI.Div p={10} style={{zIndex: 2}}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              props.catalogueDetails(props.productID);
            }}>
            <UI.Text line={1} font={fonts.mm} size={14} color={colors.violet}>
              {props.designNo}
            </UI.Text>
            <UI.Text line={1} font={fonts.mm} size={14} color="#777">
              #Colors: {props.numColors ? props.numColors : 0}
            </UI.Text>

            {/* <UI.Flex spaceb width="70%" mt={5} mb={5}>
                                <FontAwesome name="star" size={17} color="#ffb726" />
                                <FontAwesome name="star" size={17} color="#ffb726" />
                                <FontAwesome name="star" size={17} color="#ffb726" />
                                <FontAwesome name="star" size={17} color="#ffb726" />
                                <FontAwesome name="star" size={17} color="#ffb726" />
                  </UI.Flex> 
                */}
            <UI.Text line={1} font={fonts.mm} size={14} color="#777">
              {props.name}
            </UI.Text>
          </TouchableOpacity>
        </UI.Div>
      </UI.Div>
    );
  };
  return (
    <_LayoutScanner
      title="Scan Using Design No "
      goBack={props.navigation.goBack}>
      <View style={{flex: 1, padding: 10}}>
        <View style={{flex: 1}}>
          <View
            style={{
              backgroundColor: '#fff',
              marginTop: '5%',
              borderRadius: 15,
              elevation: 5,
              padding: 10,
              width: '100%',
              position: 'relative',
            }}>
            <UI.Div p={10}>
              <UI.InputBlue
                placeholder="Design name "
                icontype="a"
                icon="user"
                value={ProductName}
                onChangeText={value => {
                  searchProduct(value);
                }}
              />
            </UI.Div>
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
                    <UI.Div width="85%">
                      <UI.Text size={16} font={fonts.mm} color={colors.violet}>
                        {item.name}
                      </UI.Text>
                    </UI.Div>
                    {/*  */}

                    <UI.Div width="15%">
                      {/* */}
                      {/* <ImageFallback
                        url={{
                          uri: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmCy16nhIbV3pI1qLYHMJKwbH2458oiC9EmA&s`,
                        }}
                        // url={`${imageUrl}a/${el.largeThumbnail}`}
                        //
                        // ImStyle={styles.tinyLogo}
                        style={{width: 50, height: 50}}
                      /> */}
                      {/* <Image
                      style={{width: 50, height: 50}}
                      source={{
                        uri: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmCy16nhIbV3pI1qLYHMJKwbH2458oiC9EmA&s`,
                      }}
                    /> */}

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
              zIndex: Platform.OS == 'ios' ? -1 : 1,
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

        {/* <View
          style={{
            flex: 2,
            marginTop: 10,
            // borderWidth: 1,
            zIndex: -1,
          }}>
          {console.log(catalogList)}
          {productLoading ? (
            <ActivityIndicator
              size={15}
              // style={[
              //   styles.partyLoading,
              //   partyLoading !== true ? {opacity: 0} : null,
              // ]}
              color={colors.violet}
            />
          ) : (
            <ScrollView>
              <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
                {filterCatalogList.map((el, index) => (
                  <UI.Div key={index} style={styles.productBox}>
                    <TouchableOpacity
                      activeOpacity={0.9}
                      onPress={() => {}}
                      style={{zIndex: 1}}>
                      {el.masterImage != null ? (
                        <Image
                          source={{uri: el.masterImage}}
                          style={styles.productImage}
                        />
                      ) : (
                        <Image
                          source={images.NoImage}
                          style={styles.productImage}></Image>
                      )}
                    </TouchableOpacity>
                    <UI.Div p={10} style={{zIndex: 2}}>
                      <TouchableOpacity
                        activeOpacity={0.9}
                        onPress={() => {
                          // el.catalogueDetails(el.productID);
                        }}>
                        <UI.Text
                          line={1}
                          font={fonts.mm}
                          size={14}
                          color={colors.violet}>
                          {el.designNo}
                        </UI.Text>
                        <UI.Text
                          line={1}
                          font={fonts.mm}
                          size={14}
                          color="#777">
                          #Colors: {el.numColors ? el.numColors : 0}
                        </UI.Text>

                        <UI.Text
                          line={1}
                          font={fonts.mm}
                          size={14}
                          color="#777">
                          {el.name}
                        </UI.Text>
                      </TouchableOpacity>
                    </UI.Div>
                  </UI.Div>
                ))}
              </View>
            </ScrollView>
          )}
        </View> */}
      </View>
    </_LayoutScanner>
  );
};

export default ScanUsingDesignNo;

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
    marginLeft: 'auto',
    marginRight: 'auto',
    zIndex: 1,
    borderRadius: 15,
    // position: 'absolute',
    width: '100%',
    // top: 42,
    backgroundColor: '#fff',
    marginBottom: 0,
    maxHeight: 300,
    elevation: 3,
  },
  productBox: {
    elevation: 2,
    borderColor: 'transparent',
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: '#fff',
    margin: '2%',
    width: '46%',
    overflow: 'hidden',
  },
  productImage: {
    height: 185,
    width: '100%',
  },
});
