import React from 'react';
import {StyleSheet, TextInput, TouchableOpacity} from 'react-native';
import _Layout from '../_Layout';
import * as UI from '../UI/UI';

import AntDesign from 'react-native-vector-icons/AntDesign';

import {fonts, colors, images} from '../Design';

import Image from 'react-native-image-progress';
import ProgressBar from 'react-native-progress/Bar';

const CatalogueItem = props => {
  let sizes =
    props.sizes != null ? (props.sizes != undefined ? props.sizes : []) : [];
  return props.productID != null ? (
    <UI.Div
      width="100%"
      mb={15}
      bg="#fff"
      pt={15}
      pl={15}
      pr={15}
      o={10}
      style={style.container}>
      <UI.Flex spaceb>
        <UI.Flex maxwidth="80%">
          <UI.Div
            height={50}
            o={5}
            width={60}
            bg="#e6e6e6"
            style={{overflow: 'hidden'}}>
            {props.masterImage != null ? (
              <Image
                indicator={ProgressBar}
                source={{uri: props.masterImage}}
                style={style.productImages}
              />
            ) : (
              <Image source={images.NoImage3} style={style.productImages} />
            )}
          </UI.Div>
          <UI.Div ml={10} maxwidth="80%" width="100%">
            <UI.Text
              width="80%"
              line={1}
              font={fonts.mb}
              size={14}
              color={colors.violet}>
              {props.name}
            </UI.Text>
            <UI.Text line={1} font={fonts.mm} size={12} color="#777">
              {props.designNo}
            </UI.Text>
          </UI.Div>
        </UI.Flex>
        <UI.Div>
          <TouchableOpacity
            onPress={() => props._removeFromCart(props.productID)}>
            <AntDesign name="minuscircleo" color="#da223a" size={20} />
          </TouchableOpacity>
        </UI.Div>
      </UI.Flex>
      <UI.Container mt={10}>
        {sizes.length == undefined ? null : sizes.length == 0 ? null : (
          <UI.Flex spaceb width="100%" ml="auto" mr="auto" mb={10}>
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

        {sizes.length == undefined
          ? null
          : sizes.length == 0
          ? null
          : sizes.map((item, i) => {
              if (sizes.length - 1 == i) {
                return (
                  <UI.Flex
                    middle
                    key={i}
                    height={40}
                    spaceb
                    width="100%"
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
                          props.quantity[i] == undefined
                            ? ''
                            : `${props.quantity[i]}`
                        }
                        style={[style.searchBox, fonts.mm]}
                        onChangeText={text => {
                          props._updateCart(
                            props.productID,
                            i,
                            text.replace(/[^0-9]/g, ''),
                          );
                        }}></TextInput>
                    </UI.Flex>
                  </UI.Flex>
                );
              } else {
                return (
                  <UI.Flex
                    middle
                    key={i}
                    height={40}
                    spaceb
                    style={style.borderBot}
                    width="100%"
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
                          props.quantity[i] == undefined
                            ? ''
                            : `${props.quantity[i]}`
                        }
                        style={[style.searchBox, fonts.mm]}
                        onChangeText={text => {
                          props._updateCart(
                            props.productID,
                            i,
                            text.replace(/[^0-9]/g, ''),
                          );
                        }}></TextInput>
                    </UI.Flex>
                  </UI.Flex>
                );
              }
            })}
      </UI.Container>
    </UI.Div>
  ) : null;
};

const style = StyleSheet.create({
  productImages: {
    height: 50,
    width: 60,
    resizeMode: 'stretch',
    borderRadius: 5,
  },
  container: {
    elevation: 2,
  },
  borderBot: {
    borderBottomColor: '#c8c4fc',
    borderBottomWidth: 1,
  },
  searchBox: {
    color: '#000',
    fontSize: 13,
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 10,
    paddingRight: 10,
    lineHeight: 14,
    height: 25,
    borderColor: '#bbb',
    borderWidth: 1,
    borderRadius: 40,
    width: 100,
    textAlign: 'right',
  },
});

export default CatalogueItem;
