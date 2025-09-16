import React from 'react';
import {TouchableOpacity} from 'react-native';
import * as UI from './UI/UI';
import {colors, fonts} from './Design';
import Entypo from 'react-native-vector-icons/Entypo';
import Zocial from 'react-native-vector-icons/Zocial';
import Ionicons from 'react-native-vector-icons/Ionicons';

const HeaderScanner = props => {
  return (
    <UI.Flex bg="#099fc4" p={10}>
      <UI.Flex middle width="70%" maxwidth="70%" minwidth="70%">
        <TouchableOpacity
          activeOpacity={0.8}
          style={{marginRight: 10}}
          onPress={() => {
            props.goBack();
          }}>
          <Ionicons name="chevron-back-outline" color="#fff" size={28} />
        </TouchableOpacity>
        <UI.Div>
          <UI.Text width={200} color="#fff" size={13} font={fonts.mm} line={1}>
            {props.title}
          </UI.Text>
        </UI.Div>
      </UI.Flex>
    </UI.Flex>
  );
};

export default HeaderScanner;