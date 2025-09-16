import React, {useEffect, useRef, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import GlobalState from './src/context/GlobalState';

//Screens
import Login from './src/screens/Login';
import Welcome from './src/screens/Welcome';

import {Provider, useDispatch} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {store, persistor} from './src/redux/store';
import Navigation from './Navigation';
import {DeviceEventEmitter, AppState, Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {isEditModeOrNot} from './src/redux/reducerSlice/PackingSlice';
import ErrorBoundary from 'react-native-error-boundary';
import FallbackScreen from './src/screens/FallbackScreen';
import _Login from './BAL/_Login';
import DeviceInfo from 'react-native-device-info';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GlobalState>
          <SafeAreaProvider>
            <AppWithDispatch />
          </SafeAreaProvider>
        </GlobalState>
      </PersistGate>
    </Provider>
  );
}

function AppWithDispatch() {
  const action = useRef(new _Login()).current;
  const dispatch = useDispatch();
  const navigationRef = useRef();
  const [deviceData, setDeviceData] = useState({
    brand: '',
    model: '',
    systemVersion: '',
    manufacturer: '',
    deviceName: '',
    isEmulator: '',
  });

  useEffect(() => {
    const getDeviceInfo = async () => {
      const details = {
        brand: DeviceInfo.getBrand(),
        model: DeviceInfo.getModel(),
        systemVersion: DeviceInfo.getSystemVersion(),
        manufacturer: await DeviceInfo.getManufacturer(),
        deviceName: await DeviceInfo.getDeviceName(),
        isEmulator: await DeviceInfo.isEmulator(),
      };
      setDeviceData(details);
    };

    getDeviceInfo();
    const handleAppStateChange = async nextAppState => {
      if (nextAppState === 'background' || nextAppState === 'inactive') {
        await AsyncStorage.setItem('isUserActive', 'false');
        console.log('App moved to the background, value set to false.');

        // dispatch(
        //   isEditModeOrNot({
        //     packID: null,
        //   }),
        // );
      }
    };
    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );
    return () => {
      subscription.remove();
    };
  }, [dispatch]);

  // const errorHandler = async (error, stackTrace) => {
  //   console.log('error :>> ', error);
  //   const value = {
  //     ExceptionMessage: error.message,
  //     StackTrace: `${error.stack}`,
  //     DeviceInfo: JSON.stringify(deviceData),
  //   };

  //   let res = await action.submitError(value);
  //   console.log('res', res);
  //   // /* Log the error to an error reporting service */ oops!
  // };

  const errorHandler = (error, stackTrace) => {
    console.log('error :>> ', error);

    const value = {
      ExceptionMessage: error.message,
      StackTrace: `${error.stack}`,
      DeviceInfo: JSON.stringify(deviceData),
    };

    // fire and forget async
    (async () => {
      try {
        let res = await action.submitError(value);
        console.log('res', res);
      } catch (err) {
        console.log('submitError failed', err);
      }
    })();
  };

  return (
    <ErrorBoundary FallbackComponent={FallbackScreen} onError={errorHandler}>
      <SafeAreaView style={{flex: 1, backgroundColor: '#099fc4'}}>
        <NavigationContainer ref={navigationRef}>
          <Navigation />
        </NavigationContainer>
      </SafeAreaView>
    </ErrorBoundary>
  );
}
