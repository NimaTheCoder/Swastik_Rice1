// This is Each Catolog for Home
import React, {Component} from 'react';
import {Image, TouchableOpacity, StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Zocial from 'react-native-vector-icons/Zocial';
import {colors, fonts, images} from '../Design';
import * as UI from '../UI/UI';

export default class ProductItem extends Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <UI.Div style={style.productBox}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            this.props.catalogueDetails(this.props.productID);
          }}
          style={{zIndex: 1}}>
          {this.props.masterImage != null ? (
            <Image
              source={{uri: this.props.masterImage}}
              style={style.productImage}
            />
          ) : (
            <Image source={images.NoImage} style={style.productImage}></Image>
          )}
        </TouchableOpacity>
        <UI.Div p={10} style={{zIndex: 2}}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              this.props.catalogueDetails(this.props.productID);
            }}>
            <UI.Text line={1} font={fonts.mm} size={14} color={colors.violet}>
              {this.props.designNo}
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
              {this.props.name}
            </UI.Text>
            <UI.Text line={1} font={fonts.mm} size={14} color="#777">
              #Colors: {this.props.numColors ? this.props.numColors : 0}
            </UI.Text>
            <UI.Text font={fonts.mm} size={14} color="#777">
              MRP : ₹ {this.props.mrp} /-
            </UI.Text>
          </TouchableOpacity>
          <UI.Flex spaceb mt={10}>
            <UI.Flex
              height={30}
              center
              middle
              o={20}
              bg={colors.violet}
              minwidth="70%"
              maxwidth="70%"
              width="70%">
              <UI.Text color="#fff" size={14}>
                WSP : ₹ {this.props.wsp}
              </UI.Text>
            </UI.Flex>
            {this.props.isAdd === true ? (
              <TouchableOpacity
                style={{
                  maxWidth: '25%',
                  width: '25%',
                  minWidth: '25%',
                  marginRight: -10,
                }}
                onPress={() => {
                  this.props.toggleCart(this.props.productID, true);
                }}>
                <UI.Flex
                  height={30}
                  center
                  middle
                  otl={20}
                  obl={20}
                  bg="#ffd737"
                  minwidth="100%"
                  maxwidth="100%"
                  width="100%">
                  <Ionicons
                    name="checkmark-done-outline"
                    color={colors.violet}
                    size={17}
                  />
                </UI.Flex>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={{
                  maxWidth: '25%',
                  width: '25%',
                  minWidth: '25%',
                  marginRight: -10,
                }}
                onPress={() => {
                  this.props.toggleCart(this.props.productID, false);
                }}>
                <UI.Flex
                  height={30}
                  center
                  middle
                  otl={20}
                  obl={20}
                  bg="#ffd737"
                  minwidth="100%"
                  maxwidth="100%"
                  width="100%">
                  <Zocial name="cart" color={colors.violet} size={17} />
                </UI.Flex>
              </TouchableOpacity>
            )}
          </UI.Flex>
        </UI.Div>
      </UI.Div>
    );
  }
}

export const style = StyleSheet.create({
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
