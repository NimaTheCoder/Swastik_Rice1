import React from 'react';
import {
  StyleSheet,
  TextInput,
  Alert,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Global from '../utility/Global';
import Swiper from 'react-native-swiper';
import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import * as Utility from '../utility/General';
import {fonts, colors, images} from '../components/Design';
import Tools from '../components/UI/Tools';
import Image from 'react-native-image-progress';
import ProgressBar from 'react-native-progress/Bar';
import {Modal} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import ImageViewer from 'react-native-image-zoom-viewer';

export default class CatalogueDetails extends Global {
  constructor(props) {
    super(props);
    this.toolsRef = React.createRef();
    this.state = {
      zoomImageIndex: 0,
      productDetails: {
        designNo: '',
        images: [],
        isAdd: false,
        masterImage: '',
        masterImageMedium: '',
        mrp: 0,
        name: '',
        new: true,
        productID: null,
        quantity: [10, 20],
        sizes: [],
        wsp: 0,
      },
      cartCount: 0,
      totalPrice: 0.0,
      screen: false,
      isModalVisible: false,
    };
  }
  updateSize(index, value) {
    let {productDetails} = {...this.state};
    productDetails.quantity[index] = value;
    this.setState(
      () => {
        return {
          productDetails: productDetails,
        };
      },
      () => {
        this.updateAmount();
      },
    );
  }
  updateAmount() {
    let totalPrice = 0,
      totalQuantity = 0;

    let totalQtPerItem = Utility.sumOfArray(this.state.productDetails.quantity);
    totalQuantity = totalQtPerItem;
    totalPrice = this.state.productDetails.wsp * totalQtPerItem;
    this.setState({
      totalPrice: this.changeFormat(totalPrice.toFixed(2)),
    });
  }
  _addToCart() {
    this.toolsRef.showLoader();
    let {productDetails} = {...this.state};

    if (productDetails.quantity == []) {
      productDetails.quantity = null;
    }
    if (productDetails.sizes == []) {
      productDetails.sizes = null;
    }
    const response = this.addToCart(productDetails);
    if (response == true) {
      this.toolsRef.hideLoader();
      Alert.alert('', 'Item successfully added to your cart');
      this.props.navigation.navigate('Catalogue');
    } else {
      this.toolsRef.hideLoader();
      Alert.alert('Error', 'Something went wrong!');
    }
  }
  _updateCart() {
    this.toolsRef.showLoader();
    let {productDetails} = {...this.state};

    if (productDetails.quantity == []) {
      productDetails.quantity = null;
    }
    if (productDetails.sizes == []) {
      productDetails.sizes = null;
    }
    const response = this.updateCart(this.state.productDetails);
    this.toolsRef.hideLoader();
    if (response == true) {
      this.props.navigation.navigate('Catalogue');
      // this.alert("Cart", "Your design sccessfully added to the cart!",()=>{
      //     this.setState(()=>{
      //         return {screen:false}
      //     },()=>{
      //         this.props.navigation.navigate('Catalogue');
      //     })

      // });
      //this.props.navigation.navigate('Catalogue');
      //Alert.alert("Cart", "Your design sccessfully added to the cart!");
    } else {
      //this.alert("Error", "Something went wrong!. Please check your internet connection");
      Alert.alert(
        'Error',
        'Something went wrong!. Please check your internet connection',
      );
    }
  }

  componentDidMount() {
    this._focused = this.props.navigation.addListener('focus', () => {
      const {productDetails} = {...this.props.route.params};

      if (productDetails.quantity == null) {
        productDetails.quantity = [];
      }
      if (productDetails.sizes == null) {
        productDetails.sizes = [];
      }
      let cartCount = this.getCartCount();
      this.setState(
        () => {
          return {
            productDetails: productDetails,
            cartCount: cartCount,
            screen: true,
            totalPrice: 0.0,
          };
        },
        () => {
          this.updateAmount();
        },
      );
    });
    this._blur = this.props.navigation.addListener('blur', () => {
      this.setState({
        productDetails: {
          designNo: '',
          images: [],
          isAdd: false,
          masterImage: '',
          masterImageMedium: '',
          mrp: 0,
          name: '',
          new: true,
          productID: null,
          quantity: [10, 20],
          sizes: [],
          wsp: 0,
        },
        cartCount: 0,
        totalPrice: 0.0,
        screen: false,
      });
    });
  }
  componentWillUnmount() {
    this._focused();
    this._blur();
  }

  changeFormat(num) {
    {
      var num_parts = num.toString().split('.');
      num_parts[0] = num_parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return num_parts.join('.');
    }
  }
  render() {
    let catImages = [];
    let masterImage = '';
    const {productDetails} = {...this.state};
    console.log('productDetails', productDetails);
    if (productDetails != undefined) {
      if (this.state.screen == true) {
        catImages = productDetails.images;
        if (catImages != null) {
          catImages = Utility.removeDuplicate(catImages);
          if (
            productDetails.masterImageMedium != '' &&
            productDetails.masterImageMedium != null
          ) {
            catImages.unshift(productDetails.masterImageMedium);
          }
        } else {
          catImages = [];
        }
        if (productDetails.masterImageMedium == null) {
          if (productDetails.masterImage == null) {
            masterImage = '';
          } else {
            masterImage = productDetails.masterImage;
          }
        } else {
          masterImage = productDetails.masterImageMedium;
        }
      }
      //console.log(catImages)
    }
    console.log('catImages', catImages);
    return this.state.screen == true ? (
      <_Layout
        tools={
          <Tools
            ref={ref => {
              this.toolsRef = ref;
            }}
          />
        }
        cartCount={this.state.cartCount}
        title="Product Details"
        {...this.props}>
        {this.state.productDetails.productID != null ? (
          <>
            <KeyboardAwareScrollView keyboardShouldPersistTaps="always">
              <TouchableOpacity
                style={{
                  overflow: 'hidden',
                  backgroundColor: '#fff',
                  width: '100%',
                  justifyContent: 'center',
                  marginLeft: 'auto',
                  marginRight: 'auto',
                  height: 450,
                }}>
                {catImages.length == 0 ? (
                  <>
                    {masterImage != '' ? (
                      <Image
                        indicator={ProgressBar}
                        source={{uri: masterImage}}
                        style={{
                          width: '100%',
                          height: 400,
                          marginLeft: 'auto',
                          marginRight: 'auto',
                          resizeMode: 'stretch', // Image poori dikhegi bina cut hue
                        }}
                      />
                    ) : (
                      <Image
                        source={images.NoImage2}
                        style={style.productImages}
                      />
                    )}
                  </>
                ) : (
                  <Swiper
                    style={{
                      height: '100%',
                    }}
                    dot={<UI.Div style={style.dot} />}
                    pagingEnabled={true}
                    key={1}
                    activeDot={<UI.Div style={style.activeDot} />}>
                    {catImages.map((item, i) => {
                      console.log('item', item);
                      return (
                        <TouchableOpacity
                          onPress={() => {
                            this.setState({isModalVisible: true});
                            this.setState({
                              zoomImageIndex: i,
                            });
                          }}
                          key={i}>
                          <Image
                            indicator={ProgressBar}
                            style={{
                              width: '100%',
                              height: 400,
                              marginLeft: 'auto',
                              marginRight: 'auto',
                              resizeMode: 'stretch',
                            }}
                            source={{uri: item}}
                          />
                        </TouchableOpacity>
                      );
                    })}
                  </Swiper>
                )}
              </TouchableOpacity>

              <UI.Container>
                <UI.Div width="80%" ml="auto" mr="auto" mb={15} mt={15}>
                  <UI.Text color="#099fc4" font={fonts.mb} size={17}>
                    {this.state.productDetails.name}
                  </UI.Text>
                  <UI.Text color="#8b8b8b" size={12} mt={5}>
                    {this.state.productDetails.designDes != undefined
                      ? this.state.productDetails.designDes != null
                        ? this.state.productDetails.designDes
                        : ''
                      : ''}
                  </UI.Text>
                </UI.Div>
                {this.state.productDetails.sizes.length == 0 ? null : (
                  <UI.Flex spaceb width="80%" ml="auto" mr="auto" mb={10}>
                    <UI.Div minwidth="50%" maxwidth="50%">
                      <UI.Text color={colors.violet} size={14}>
                        Size
                      </UI.Text>
                    </UI.Div>
                    <UI.Flex end minwidth="50%" maxwidth="50%">
                      <UI.Text color={colors.violet} size={14}>
                        Quantity
                      </UI.Text>
                    </UI.Flex>
                  </UI.Flex>
                )}

                {this.state.productDetails.sizes.map((item, i) => {
                  return this.state.productDetails.sizes.length - 1 == i ? (
                    <UI.Flex
                      middle
                      key={i}
                      height={40}
                      mt={1}
                      spaceb
                      width="80%"
                      ml="auto"
                      mr="auto">
                      <UI.Div minwidth="50%" maxwidth="50%">
                        <UI.Text color={colors.violet} size={14}>
                          {item}
                        </UI.Text>
                      </UI.Div>
                      <UI.Flex end minwidth="50%" maxwidth="50%">
                        <TextInput
                          maxLength={5}
                          keyboardType="numeric"
                          value={
                            this.state.productDetails.quantity[i] == undefined
                              ? ''
                              : `${this.state.productDetails.quantity[i]}`
                          }
                          style={[style.searchBox, fonts.mm]}
                          onChangeText={text => {
                            this.updateSize(i, text.replace(/[^0-9]/g, ''));
                          }}
                        />
                      </UI.Flex>
                    </UI.Flex>
                  ) : (
                    <UI.Flex
                      style={style.borderBot}
                      middle
                      key={i}
                      height={40}
                      mt={1}
                      spaceb
                      width="80%"
                      ml="auto"
                      mr="auto">
                      <UI.Div minwidth="50%" maxwidth="50%">
                        <UI.Text color={colors.violet} size={14}>
                          {item}
                        </UI.Text>
                      </UI.Div>
                      <UI.Flex end minwidth="50%" maxwidth="50%">
                        <TextInput
                          maxLength={5}
                          keyboardType="numeric"
                          value={
                            this.state.productDetails.quantity[i] == undefined
                              ? ''
                              : `${this.state.productDetails.quantity[i]}`
                          }
                          style={[style.searchBox, fonts.mm]}
                          onChangeText={text => {
                            this.updateSize(i, text.replace(/[^0-9]/g, ''));
                          }}></TextInput>
                      </UI.Flex>
                    </UI.Flex>
                  );
                })}

                <UI.Div mt={20} width="80%" ml="auto" mr="auto">
                  {this.state.productDetails.isAdd == true ? (
                    <UI.ButtonViolet
                      text="UPDATE CART"
                      onPress={() => {
                        this._updateCart();
                      }}
                    />
                  ) : (
                    <UI.ButtonViolet
                      text="ADD TO CART"
                      onPress={() => {
                        this._addToCart();
                      }}
                    />
                  )}
                </UI.Div>
                <UI.Flex spaceb width="80%" mt={20} mb={10} ml="auto" mr="auto">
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
              </UI.Container>
            </KeyboardAwareScrollView>
          </>
        ) : null}
        <Modal
          animationType="fade"
          transparent={true}
          visible={this.state.isModalVisible}
          onRequestClose={() => {
            this.setState({isModalVisible: false});
          }}>
          <ImageViewer
            onCancel={() => {
              this.setState({isModalVisible: false});
            }}
            index={this.state.zoomImageIndex}
            backgroundColor="rgba(20, 20, 20, 0.8)"
            renderHeader={() => (
              <TouchableOpacity
                onPress={() => {
                  this.setState({isModalVisible: false});
                }}
                style={{
                  marginLeft: 'auto',
                  position: 'absolute',
                  right: 0,
                  top: 30,
                  backgroundColor: '#000',
                  padding: 10,
                  borderRadius: 50,
                  zIndex: 21,
                  margin: 30,
                }}>
                <AntDesign name="close" size={30} color={'#fff'} />
              </TouchableOpacity>
            )}
            style={{width: '100%', height: '30%'}}
            imageUrls={catImages.map(el => {
              return {
                url: el,
              };
            })}
          />

          {/* <Image
                  indicator={ProgressBar}
                  source={{uri: masterImage}}
                  style={style.modalImage}
                /> */}
        </Modal>
      </_Layout>
    ) : null;
  }
}

const style = StyleSheet.create({
  productImages: {
    height: 580,
    resizeMode: 'stretch',
  },
  dot: {
    backgroundColor: '#b5b5b5',
    width: 12,
    height: 12,
    borderRadius: 12,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
  },
  activeDot: {
    backgroundColor: '#c4c3fc',
    width: 12,
    height: 12,
    borderRadius: 12,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
  },
  borderBot: {
    borderBottomColor: '#5ea7e5',
    borderBottomWidth: 1,
  },
  searchBox: {
    fontSize: 13,
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 10,
    paddingRight: 10,
    lineHeight: 14,
    height: 25,
    backgroundColor: '#fff',
    borderRadius: 40,
    width: 100,
    textAlign: 'right',
    color: '#000',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    // backgroundColor: '#fff',
    // padding: 20,
    // borderRadius: 10,
    // elevation: 5,
  },
  modalImage: {
    height: 480,
    width: 325,
    resizeMode: 'stretch',
  },
});
