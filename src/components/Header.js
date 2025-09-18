import React, {useState} from 'react';
import {TouchableOpacity, StyleSheet, TextInput} from 'react-native';
import * as UI from './UI/UI';
import {colors, fonts} from './Design';
import Entypo from 'react-native-vector-icons/Entypo';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Zocial from 'react-native-vector-icons/Zocial';

export default props => {

  const [search, setSearch] = useState('');
  return (
    <UI.Flex bg="#F1CF26" p={10}>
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
          <EvilIcons
            name="search"
            color="#888"
            size={25}
            style={{
              position: 'absolute',
              zIndex: 1,
              top: 7,
              left: 5,
            }}
          />
          <TextInput
            placeholder="Search designs..."
            placeholderTextColor="#aaa"
            value={search}
            onChangeText={text => {
              setSearch(text);
              if (props.searchCatalogue != undefined) {
                props.searchCatalogue(text);
              }
            }}
            style={[style.searchBox, fonts.mm]}></TextInput>
        </UI.Div>
      </UI.Flex>
      <UI.Flex middle end width="30%" maxwidth="30%" minwidth="30%">
        <TouchableOpacity
          activeOpacity={0.8}
          style={{marginRight: 10}}
          onPress={() => {
            if (props.sort != undefined) {
              props.sort();
            }
          }}>
          {props.sortApply == true ? (
            <MaterialCommunityIcons
              style={style.active}
              name="checkbox-blank-circle"
              color="yellow"
              size={12}
            />
          ) : null}
          <MaterialCommunityIcons name="sort-variant" color="#fff" size={25} />
        </TouchableOpacity>
        <TouchableOpacity
          backgroundColor={{backgroundColor: colors.violet}}
          activeOpacity={0.8}
          style={{marginRight: 10}}
          onPress={() => {
            props.navigation.navigate('FilterCatalogue');
          }}>
          {props.filterApply == true ? (
            <MaterialCommunityIcons
              style={style.active}
              name="checkbox-blank-circle"
              color="yellow"
              size={12}
            />
          ) : null}
          <AntDesign name="filter" color="#fff" size={25} />
        </TouchableOpacity>
        {props.carthide == undefined ? (
          <TouchableOpacity
            activeOpacity={0.8}
            style={{marginRight: 10, position: 'relative'}}
            onPress={() => {
              props.navigation.navigate('Cart');
               

            }}>
            <UI.Flex
              center
              middle
              bg="#fff"
              o={50}
              r={-12}
              t={-5}
              height={20}
              width={20}
              style={{position: 'absolute'}}>
              <UI.Text font={fonts.mb} size={10} color={colors.violet}>
                {props.cartCount != null
                  ? props.cartCount != undefined
                    ? props.cartCount
                    : 0
                  : 0}
              </UI.Text>
            </UI.Flex>
            <Zocial name="cart" color="#fff" size={25} />
          </TouchableOpacity>
        ) : null}
      </UI.Flex>
    </UI.Flex>
  );
};

const style = StyleSheet.create({
  searchBox: {
    backgroundColor: '#fff',
    padding: 0,
    color: '#000',
    paddingLeft: 35,
    paddingRight: 15,
    height: 35,
    backgroundColor: '#fff',
    borderRadius: 40,
    width: 190,
  },
  active: {
    position: 'absolute',
    left: -5,
    top: 0,
  },
});
