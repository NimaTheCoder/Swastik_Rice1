import React from 'react';
import {StyleSheet, TextInput, Alert} from 'react-native';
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

export default class ProductDetails extends Global {
  constructor(props) {
    super(props);
    this.toolsRef = React.createRef();
    this.state = {
      productDetails: {
        id: null,
        designNo: '',
        mrp: 0,
        wsp: 0,
        hsnID: 0,
        gst: 0,
        sizeID: 0,
        size: '',
        sortNum: null,
      },
      cartCount: 0,
      totalPrice: 0.0,
      screen: false,
    };
  }
  // updateSize(index, value) {
  //     let { productDetails } = { ...this.state };
  //     productDetails.quantity[index] = value;
  //     this.setState(() => {
  //         return {
  //             productDetails: productDetails
  //         };
  //     }, () => {
  //         this.updateAmount();
  //     })

  // }
  // updateAmount() {
  //     let totalPrice = 0, totalQuantity = 0;

  //     let totalQtPerItem = Utility.sumOfArray(this.state.productDetails.quantity);
  //     totalQuantity = totalQtPerItem;
  //     totalPrice = (this.state.productDetails.wsp * totalQtPerItem);
  //     this.setState({
  //         totalPrice: this.changeFormat(totalPrice.toFixed(2))
  //     })
  // }
  _addToCart() {
    this.toolsRef.showLoader();
    let {productDetails} = this.state;

    if (productDetails.quantity == []) {
      productDetails.quantity = null;
    }
    if (productDetails.size == []) {
      productDetails.size = null;
    }
    const response = this.addToCart(productDetails);
    if (response == true) {
      this.toolsRef.hideLoader();
      Alert.alert('', 'Item successfully added to your cart');
      this.props.navigation.navigate('Catalogue', {});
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
    if (productDetails.size == []) {
      productDetails.size = null;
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
  // componentDidMount() {
  //   this._focused = this.props.navigation.addListener('focus', async () => {
  //     const productDetails =  await this.action.getOrderDetailsModal(orderNo)
  //     if (productDetails?.quantity == null) {
  //         productDetails.quantity = [];
  //     }
  //     if (productDetails?.size == null) {
  //         productDetails.size = [];
  //     }
  //     let cartCount = this.getCartCount();
  //     this.setState(
  //       () => {
  //         return {
  //           productDetails: productDetails,
  //           cartCount: cartCount,
  //           screen: true,
  //           totalPrice: 0.0,
  //         };
  //       },
  //       () => {
  //         // this.updateAmount();
  //       },
  //     );
  //   });
  //   this._blur = this.props.navigation.addListener('blur', () => {
  //     this.setState({
  //       productDetails: {
  //           id: null,
  //           designNo: '',
  //           mrp: 0,
  //           wsp: 0,
  //           hsnID: 0,
  //           gst: 0,
  //           sizeID: 0,
  //           size: '',
  //           sortNum: null,
  //       },
  //       cartCount: 0,
  //       totalPrice: 0.0,
  //       screen: false,
  //     });
  //   });
  // }
  // componentWillUnmount() {
  //   this._focused();
  //   this._blur();
  // }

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
        {
          // (this.state.productDetails.productID != null) ?
          <>
            <UI.Div
              height={200}
              width="100%"
              bg="#e6e6e6"
              style={{overflow: 'hidden'}}>
              {catImages.length == 0 ? (
                <>
                  {masterImage != '' ? (
                    <Image
                      indicator={ProgressBar}
                      source={{uri: masterImage}}
                      style={style.productImages}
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
                  style={style.wrapper}
                  dot={<UI.Div style={style.dot} />}
                  pagingEnabled={true}
                  key={1}
                  activeDot={<UI.Div style={style.activeDot} />}>
                  {catImages.map((item, i) => {
                    return (
                      <UI.Div key={i}>
                        <Image
                          indicator={ProgressBar}
                          style={style.productImages}
                          source={{uri: item}}></Image>
                      </UI.Div>
                    );
                  })}
                </Swiper>
              )}
            </UI.Div>
            <KeyboardAwareScrollView keyboardShouldPersistTaps="always">
              <UI.Container>
                <UI.Div width="80%" ml="auto" mr="auto" mb={15} mt={15}>
                  <UI.Text color="#099fc4" font={fonts.mb} size={17}>
                    Shirt
                  </UI.Text>
                  <UI.Text color="#8b8b8b" size={12} mt={5}>
                    {/* {
                        this.state.productDetails.designDes != undefined ? this.state.productDetails.designDes != null ? this.state.productDetails.designDes : '' : ''
                         } */}
                    test
                  </UI.Text>
                </UI.Div>
                {
                  // this.state.productDetails.sizes.length == 0 ? null :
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
                }

                {
                  // this.state.productDetails.sizes.map((item, i) => {
                  //     return this.state.productDetails.sizes.length - 1 == i ?
                  //     <UI.Flex middle key={i} height={40} mt={1} spaceb width="80%" ml="auto" mr="auto">
                  //         <UI.Div minwidth="50%" maxwidth="50%" >
                  //             <UI.Text color={colors.violet} size={14}></UI.Text>
                  //         </UI.Div>
                  //         <UI.Flex end minwidth="50%"  maxwidth="50%">
                  //             <TextInput maxLength={5} keyboardType="numeric" value={this.state.productDetails.quantity[i] == undefined ? '' : `${this.state.productDetails.quantity[i]}`} style={[style.searchBox, fonts.mm]} onChangeText={text => {
                  //                 this.updateSize(i, text.replace(/[^0-9]/g, ''));
                  //             }}></TextInput>
                  //         </UI.Flex>
                  //     </UI.Flex>
                  //         :
                  //         <UI.Flex style={style.borderBot} middle key={i} height={40} mt={1} spaceb width="80%" ml="auto" mr="auto">
                  //             <UI.Div minwidth="50%" maxwidth="50%" >
                  //                 <UI.Text color={colors.violet} size={14}>{item}</UI.Text>
                  //             </UI.Div>
                  //             <UI.Flex end minwidth="50%"  maxwidth="50%">
                  //                 <TextInput maxLength={5} keyboardType="numeric" value={this.state.productDetails.quantity[i] == undefined ? '' : `${this.state.productDetails.quantity[i]}`} style={[style.searchBox, fonts.mm]} onChangeText={text => {
                  //                     this.updateSize(i, text.replace(/[^0-9]/g, ''));
                  //                 }}></TextInput>
                  //             </UI.Flex>
                  //         </UI.Flex>
                  // })

                  <UI.Flex
                    middle
                    height={40}
                    mt={1}
                    spaceb
                    width="80%"
                    ml="auto"
                    mr="auto">
                    <UI.Div minwidth="50%" maxwidth="50%">
                      <UI.Text color={colors.violet} size={14}>
                        28
                      </UI.Text>
                    </UI.Div>
                    <UI.Flex end minwidth="50%" maxwidth="50%">
                      <TextInput
                        maxLength={5}
                        keyboardType="numeric"
                        placeholderTextColor={'#777'}
                        value={[]}
                        style={[style.searchBox, fonts.mm]}
                        onChangeText={text => {
                          //  this.updateSize(i, text.replace(/[^0-9]/g, ''));
                        }}></TextInput>
                    </UI.Flex>
                  </UI.Flex>
                }

                <UI.Div mt={20} width="80%" ml="auto" mr="auto">
                  {
                    // this.state.productDetails.isAdd == true ?
                    // <UI.ButtonViolet text="ADD TO CART" onPress={() => {
                    //     this._updateCart();
                    // }} />
                    //     :
                    <UI.ButtonViolet
                      text="ADD TO CART"
                      onPress={() => {
                        this._addToCart();
                      }}
                    />
                  }
                </UI.Div>
                <UI.Flex spaceb width="80%" mt={20} mb={10} ml="auto" mr="auto">
                  <UI.Div minwidth="50%" maxwidth="50%">
                    <UI.Text font={fonts.mm} color={colors.violet} size={15}>
                      Total Price :
                    </UI.Text>
                  </UI.Div>
                  <UI.Flex end minwidth="50%" maxwidth="50%">
                    <UI.Text font={fonts.mm} color={colors.violet} size={15}>
                      ₹ 250
                    </UI.Text>
                  </UI.Flex>
                </UI.Flex>
              </UI.Container>
            </KeyboardAwareScrollView>
          </>
          // : null
        }
      </_Layout>
    ) : null;
  }
}

const style = StyleSheet.create({
  productImages: {
    height: 200,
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
  },
});
