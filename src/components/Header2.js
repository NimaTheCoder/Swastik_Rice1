import React from 'react';
import {TouchableOpacity} from 'react-native';
import * as UI from './UI/UI';
import {colors, fonts} from './Design';
import Entypo from 'react-native-vector-icons/Entypo';
import Zocial from 'react-native-vector-icons/Zocial';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';

export default props => {
  // const navigation = useNavigation();
  const {cartItems} = useSelector(state => state.cart);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <UI.Flex bg="#f1cf26" p={10}>
      <UI.Flex middle width="70%" maxwidth="70%" minwidth="70%">
        <TouchableOpacity
          activeOpacity={0.8}
          style={{marginRight: 10}}
          onPress={() => {
            props.navigation.openDrawer();
          }}>
          <MaterialIcons name="format-list-bulleted" color="#fff" size={25} />
        </TouchableOpacity>
        <UI.Div>
          <UI.Text
            width={'100%'}
            color="#fff"
            size={13}
            font={fonts.mm}
            line={1}>
            {props.title}
          </UI.Text>
        </UI.Div>
      </UI.Flex>
      <UI.Flex middle end width="30%" maxwidth="30%" minwidth="30%">
        {props.share == true ? (
          <TouchableOpacity
            activeOpacity={0.8}
            style={{marginRight: 10, position: 'relative'}}
            onPress={() => {
              if (props.sharePDF != undefined) {
                props.sharePDF();
              }
            }}>
            <Entypo name="share" color="#fff" size={20} />
          </TouchableOpacity>
        ) : props.carthide == undefined ? (
          <TouchableOpacity
            activeOpacity={0.8}
            style={{marginRight: 10, position: 'relative'}}
            onPress={() => {
              // props.navigation.navigate('Cart');
              props.navigation.navigate('CartScreen');
            }}>
            <UI.Flex
              center
              middle
              bg="#fff"
              o={50}
              r={-10}
              t={-5}
              height={20}
              width={20}
              style={{position: 'absolute'}}>
              <UI.Text font={fonts.mb} color={colors.violet}>
                {totalQuantity}
              </UI.Text>
            </UI.Flex>
            <Zocial name="cart" color="#fff" size={25} />
          </TouchableOpacity>
        ) : null}
      </UI.Flex>
    </UI.Flex>
  );
};
