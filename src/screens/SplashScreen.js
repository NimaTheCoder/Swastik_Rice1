import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState, useRef} from 'react';
import {Animated, Image, StatusBar, StyleSheet, View} from 'react-native';
import {images} from '../components/Design';
import { useSelector } from 'react-redux';

const SplashScreen = ({navigation}) => {
  const [animating, setAnimating] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current; // Initial opacity is 0
  const {login, fTimeU} = useSelector(state => state.count);

  useEffect(() => {
    // Start the fade-in animation
    Animated.timing(fadeAnim, {
      toValue: 1, // Fully visible
      duration: 1000, // Animation duration
      useNativeDriver: true,
    }).start();

    // Navigate after animation
    setTimeout(() => {
      setAnimating(false);
      // AsyncStorage.getItem('UCRD').then(res => {
      //   navigation.replace(!res ? 'Login' : 'Welcome');
      // });
      if (!login) {
        navigation.replace('Login');
      } else if (fTimeU) {
        navigation.replace('Welcome');
      } else {
        navigation.replace('Home');
      }
    }, 1000);
  }, [fadeAnim, navigation]);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#fff" />
      <Animated.Image
        source={images.Logo}
        style={[styles.splashLogo, {opacity: fadeAnim}]}
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  splashLogo: {
    width: '30%',
    height: 75,
    // resizeMode: 'contain',
    // margin: 30,
    borderRadius: 20,
  },
});
