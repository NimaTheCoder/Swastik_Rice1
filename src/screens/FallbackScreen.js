import React, {useEffect, useRef} from 'react';
import {
  DevSettings,
  Dimensions,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import _Login from '../../BAL/_Login';
import {Button, Div, Text} from '../components/UI/UI';
import DeviceInfo from 'react-native-device-info';
import RNRestart from 'react-native-restart'; // Import package from node modules

const FallbackScreen = (error, s) => {
  const submitRefresh = () => {
    RNRestart.restart();
  };

  return (
    <View style={{flex: 1, backgroundColor: '#067c99'}}>
      <ScrollView
        style={{
          flex: 1,
          backgroundColor: '#ffff',
        }}>
        <Div style={style.box} width={'90%'} ml="auto" mr="auto">
          <Text pl={20} bold mt={'30%'} size={40}>
            Oops!
          </Text>
          <Text pl={20} mt={2} size={30}>
            There's an error
          </Text>
          <Image
            style={{
              width: '90%',
              height: 400,
              marginLeft: 'auto',
              marginRight: 'auto',
              resizeMode: 'contain',
            }}
            source={require('../assets/404_screen.png')}
          />

          <Div style={style.btn}>
            <Button
              mt={20}
              pt={5}
              pb={5}
              text="Refresh"
              onPress={submitRefresh}></Button>
          </Div>
        </Div>
      </ScrollView>
    </View>
  );
};

const style = StyleSheet.create({
  box: {
    height: Dimensions.get('window').height,
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  btn: {
    width: '100%',
    position: 'absolute',
    bottom: Platform.OS == 'ios' ? '20%' : '25%',
  },
});
export default FallbackScreen;
