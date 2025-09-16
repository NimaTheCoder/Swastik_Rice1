import React from 'react';
import {ScrollView, Alert} from 'react-native';

import Global from '../utility/Global';
import * as Utility from '../utility/General';
import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import {fonts, colors} from '../components/Design';
import Tools from '../components/UI/Tools';
import CatalogueItem from '../components/Cart/CatalogueItem';
import {bookNewOrder} from '../utility/Order';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

export default class OrderSummary extends Global {
  constructor(props) {
    super(props);
    this.toolsRef = React.createRef();
    this.state = {
      catalogList: [],
      totalPrice: 0.0,
      cartCount: 0,
    };
    this._updateCart = this._updateCart.bind(this);
    this._removeFromCart = this._removeFromCart.bind(this);
  }

  componentDidMount() {
    this.toolsRef.showLoader();
    this._focused = this.props.navigation.addListener('focus', () => {
      this.toolsRef.showLoader();
      let response = this.getSelectedCatalogueList();
      this.setState({
        catalogList: response,
        cartCount: response.length,
        totalPrice: this.updateAmount(response),
      });
      this.toolsRef.hideLoader();
    });
    this._blur = this.props.navigation.addListener('blur', async () => {
      this.setState({
        catalogList: [],
      });
    });
    this.toolsRef.hideLoader();
  }
  componentWillUnmount() {
    this._focused();
    this._blur();
  }
  _updateCart(id, index, quantity) {
    let {catalogList} = {...this.state};
    const catalogListIndex = catalogList.findIndex(x => x.productID === id);

    let updateItem = null;
    if (catalogListIndex != -1) {
      updateItem = catalogList[catalogListIndex];
      updateItem.quantity[index] = quantity;
    }
    if (updateItem != null) {
      const response = this.updateCart(updateItem);
      if (response == true) {
        let catalogList = this.getSelectedCatalogueList();
        this.setState({
          catalogList: catalogList,
          cartCount: catalogList.length,
          totalPrice: this.updateAmount(catalogList),
        });
      }
    }
  }
  _removeFromCart(id) {
    const response = this.removeFromCart(id);
    if (response == true) {
      let catalogList = this.getSelectedCatalogueList();
      this.setState({
        catalogList: catalogList,
        cartCount: catalogList.length,
        totalPrice: this.updateAmount(catalogList),
      });
    } else {
      Alert.alert('', 'Something went wrong!');
    }
  }
  updateAmount(data) {
    let totalPrice = 0,
      totalQuantity = 0;
    for (let item of data) {
      let totalQtPerItem = Utility.sumOfArray(item.quantity);
      totalQuantity += totalQtPerItem;
      totalPrice += item.wsp * totalQtPerItem;
    }
    return this.changeFormat(totalPrice.toFixed(2));
  }
  changeFormat(num) {
    {
      var num_parts = num.toString().split('.');
      num_parts[0] = num_parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return num_parts.join('.');
    }
  }

  async checkoutProcess() {
    let {catalogList} = {...this.state};
    let productQT = 0;
    for (let item of catalogList) {
      productQT = Utility.sumOfArray(item.quantity);
      if (productQT == 0) {
        break;
      }
    }
    if (productQT == 0) {
      Alert.alert(
        '',
        'Please enter the quantity for each selected design to proceed',
      );
    } else {
      const CRD = await this.getUCRD();
      if (CRD.ISCUSTOMER == true) {
        if (CRD.USERID != null)
          Alert.alert(
            '',
            'Are you sure you want to create an order?',
            [
              {
                text: 'Yes',
                onPress: () => {
                  this.bookOrder();
                },
              },
              {
                text: 'No',
              },
            ],
            {cancelable: false},
          );
        else {
          Alert.alert('', 'Please logout and login again');
        }
      } else {
        this.props.navigation.navigate('PartyDetails');
      }
    }
  }

  async bookOrder() {
    try {
      this.toolsRef.showLoader();
      const CRD = await this.getUCRD();
      const catList = this.getSelectedCatalogueList();
      const req = await bookNewOrder(CRD.USERID, CRD.USERID, catList, null);
      console.log('req1', req1);
      if (req != false) {
        this.emptyCart();
        this.toolsRef.hideLoader();
        this.props.navigation.navigate('OrderPlaced', req);
      } else {
        this.toolsRef.hideLoader();
        Alert.alert('Error', 'Some error found');
      }
      this.toolsRef.hideLoader();
    } catch (ex) {
      this.toolsRef.hideLoader();
      console.log(ex);
      Alert.alert('Error', 'Some error found');
    }
  }
  render() {
    return (
      <_Layout
        tools={
          <Tools
            ref={ref => {
              this.toolsRef = ref;
            }}
          />
        }
        cartCount={this.state.cartCount}
        title="Cart Details"
        {...this.props}>
        {this.state.catalogList.length != 0 ? (
          <KeyboardAwareScrollView>
            <ScrollView key={1} keyboardShouldPersistTaps="always">
              <UI.Container p={15}>
                {this.state.catalogList.map((item, i) => {
                  return (
                    <CatalogueItem
                      key={i}
                      _updateCart={this._updateCart}
                      _removeFromCart={this._removeFromCart}
                      {...item}
                    />
                  );
                })}
              </UI.Container>
            </ScrollView>
          </KeyboardAwareScrollView>
        ) : (
          <UI.Flex column middle width="100%" mt="70%">
            <UI.Text font={fonts.mm} color={colors.violet} size={17}>
              Your cart is empty.
            </UI.Text>
            <UI.ButtonViolet
              mt={20}
              width="70%"
              text="BACK TO CATALOGUE"
              onPress={() => {
                this.props.navigation.navigate('Catalogue');
              }}
            />
          </UI.Flex>
        )}
        {this.state.catalogList.length != 0 ? (
          <UI.Container pl={15} pr={15} mt={20} mb={10}>
            <UI.ButtonViolet
              text="PROCEED TO CHECKOUT"
              onPress={() => {
                this.checkoutProcess();
              }}
            />
            <UI.Flex spaceb width="80%" mt={20} mb={10} ml="auto" mr="auto">
              <UI.Div maxwidth="50%">
                <UI.Text font={fonts.mm} color={colors.violet} size={15}>
                  Total Price :
                </UI.Text>
              </UI.Div>
              <UI.Flex end maxwidth="50%">
                <UI.Text font={fonts.mm} color={colors.violet} size={15}>
                  ₹ {this.state.totalPrice}
                </UI.Text>
              </UI.Flex>
            </UI.Flex>
          </UI.Container>
        ) : null}
      </_Layout>
    );
  }
}
