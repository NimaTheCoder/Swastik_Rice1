import React, {useState, useEffect, useRef} from 'react';
import {
  TouchableOpacity,
  Image,
  Linking,
  Alert,
  StyleSheet,
  Keyboard,
  PermissionsAndroid,
  Platform,
  View,
  StatusBar,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Picker} from '@react-native-picker/picker';
import CheckBox from 'react-native-check-box';
import AsyncStorage from '@react-native-async-storage/async-storage';

import _Layout from '../components/_LayoutFn';
import Tools from '../components/UI/Tools';
import Global from '../utility/Global';
import _Login from '../../BAL/_Login';
import {images, fonts} from '../components/Design';
import * as UI from '../components/UI/UI';
import {useContext} from 'react';
import GlobalContext from '../context/GlobalContext';
import {useDispatch} from 'react-redux';
import {
  addCartData,
  addPartyName,
  addRemarks,
  Increment,
  loginStatus,
} from '../redux/reducerSlice/SampleSlice';
import axios from 'axios';
import Share from 'react-native-share';
import DeviceInfo from 'react-native-device-info';
import ReactNativeBiometrics, {BiometryTypes} from 'react-native-biometrics';
// import { View } from 'react-native-reanimated/lib/typescript/Animated';

let timeOut;

const Login = props => {
  const rnBiometrics = new ReactNativeBiometrics({
    allowDeviceCredentials: true,
  });

  const disPatch = useDispatch();
  const toolsRef = useRef();
  const toolsRef2 = useRef();
  const action = new _Login();

  const globalContext = useContext(GlobalContext);

  // useEffect(() => {
  //     const fetchData = async () => {
  //       try {
  //         const welcomeData = getUT();
  //         console.log(welcomeData);
  //       } catch (ex) {
  //         console.log(ex);
  //       }
  //     };

  //     fetchData();
  //   }, [globalContext]);

  const [keepLogin, setKeepLogin] = useState(false);
  const [biometryType, setBiometryType] = useState(null);
  const [dataValue, setDataValue] = useState({});
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [credential, setCredential] = useState({
    email: '',
    password: '',
    companyCode: 'C004',
    userType: 'M',
  });
  const [validation, setValidation] = useState({
    email: false,
    password: false,
    companyCode: false,
  });
  const [login, setLogin] = useState(true);
  const [error, setError] = useState(false);
  const [errText, setErrText] = useState('Invalid login credentials');

  const confirmBioMetrics = async type => {
    await AsyncStorage.setItem('keepLogin', 'true');
    await AsyncStorage.setItem('keepLoginData', JSON.stringify(dataValue));
    Alert.alert('Success!', `${type} authentication enabled successfully!`);
    setKeepLogin(true);
    disPatch(loginStatus(true));
    let resWelcome = await globalContext.getWelcome();
    if (resWelcome != null && resWelcome != undefined && resWelcome != false) {
      props.navigation.navigate('Home');
    } else {
      props.navigation.navigate('Home');
    }
  };

  const cancelBioMetrics = async () => {
    await AsyncStorage.setItem('keepLogin', 'false');
    setKeepLogin(false);
    await AsyncStorage.setItem('keepLoginData', JSON.stringify(null));

    setKeepLogin(true);
    disPatch(loginStatus(true));
    let resWelcome = await globalContext.getWelcome();
    if (resWelcome != null && resWelcome != undefined && resWelcome != false) {
      props.navigation.navigate('Home');
    } else {
      props.navigation.navigate('Home');
    }
  };

  const checkBiometricForBtn = async () => {
    await rnBiometrics
      .isSensorAvailable()
      .then(resultObject => {
        const {available, biometryType} = resultObject;

        if (available) {
          setBiometryType(biometryType);
        }
      })
      .catch(error => {
        console.error('Error: ->', error);
      });
  };

  useEffect(() => {
    console.log(
      'credential final value all time------->',
      credential,
      dataValue,
    );
    setDataValue(credential);
  }, [credential]);

  const checkBiometric = async () => {
    console.log('r');
    await rnBiometrics
      .isSensorAvailable()
      .then(async resultObject => {
        const {available, biometryType} = resultObject;

        if (available && biometryType === BiometryTypes.TouchID) {
          Alert.alert(
            'TouchID',
            'Would you like to enable TouchID authentication for the next time?',
            [
              {
                text: 'Yes please',
                onPress: async () => {
                  confirmBioMetrics('TouchID');
                },
              },
              {
                text: 'Cancel',
                style: 'cancel',
                onPress: async () => {
                  cancelBioMetrics();
                },
              },
            ],
          );
        } else if (available && biometryType === BiometryTypes.FaceID) {
          Alert.alert(
            'FaceID',
            'Would you like to enable FaceID authentication for the next time?',
            [
              {
                text: 'Yes please',
                onPress: async () => {
                  confirmBioMetrics('FaceID');
                },
              },
              {
                text: 'Cancel',
                style: 'cancel',
                onPress: async () => {
                  cancelBioMetrics();
                },
              },
            ],
          );
        } else if (available && biometryType === BiometryTypes.Biometrics) {
          Alert.alert(
            'Biometrics',
            'Would you like to enable Biometrics authentication for the next time?',
            [
              {
                text: 'Yes please',
                onPress: async () => {
                  confirmBioMetrics('Biometrics');
                },
              },
              {
                text: 'Cancel',
                style: 'cancel',
                onPress: async () => {
                  cancelBioMetrics();
                },
              },
            ],
          );
        } else {
          disPatch(loginStatus(true));
          let resWelcome = await globalContext.getWelcome();
          if (
            resWelcome != null &&
            resWelcome != undefined &&
            resWelcome != false
          ) {
            props.navigation.navigate('Home');
          } else {
            props.navigation.navigate('Home');
          }
          console.log('Error');
          // Alert.alert(
          //   'Biometrics not supported',
          //   'This device does not support biometric authentication.',
          // );
        }
      })
      .catch(error => {
        console.error('Error:', error);
      });
  };
  const checkBiometriAfterLogin = async () => {
    await rnBiometrics
      .isSensorAvailable()
      .then(resultObject => {
        const {available, biometryType} = resultObject;

        if (available && biometryType === BiometryTypes.TouchID) {
          confirmBioMetrics('TouchID');
        } else if (available && biometryType === BiometryTypes.FaceID) {
          confirmBioMetrics('FaceID');
        } else if (available && biometryType === BiometryTypes.Biometrics) {
          confirmBioMetrics('Biometrics');
        } else {
          Alert.alert(
            'Biometrics not supported',
            'This device does not support biometric authentication.',
          );
        }
      })
      .catch(error => {
        console.error('Error:', error);
      });
  };
  const loginWithFaceID = async () => {
    // const {keysExist} = await rnBiometrics.biometricKeysExist();

    // if (keysExist) {
    rnBiometrics
      .simplePrompt({promptMessage: `Confirm Your ${biometryType}`})
      .then(async result => {
        const {success} = result;
        if (success) {
          const keepLoginData = await AsyncStorage.getItem('keepLoginData');

          if (keepLoginData) {
            setCredential(JSON.parse(keepLoginData));
          }

          toolsRef.current.showLoader();
          let res = await action.loginRequest(JSON.parse(keepLoginData));
          if (res != false) {
            let resUT = await globalContext.getUT();

            if (
              resUT != null &&
              resUT != undefined &&
              resUT != false &&
              resUT.ISCUSTOMER == res.IsCustomer &&
              resUT.COMPANYCODE == res.CompanyCode
            ) {
              await globalContext.margeCart();
            } else {
              await globalContext.emptyCart();
            }
            await globalContext.setUT({
              ISCUSTOMER: res.IsCustomer,
              COMPANYCODE: res.CompanyCode,
            });
            await globalContext.setUCRD({
              KEY: res.SecurityCode,
              USERID: res.UserID,
              NAME: res.FirstName,
              EMAIL: res.Email,
              PHONE: res.Phone,
              Companylogo: res.Companylogo,
              COMPANY: res.CompanyName == null ? '' : res.CompanyName,
              COMPANYCODE: res.CompanyCode,
              keepLogin: keepLogin,
              ISCUSTOMER: res.IsCustomer,
            });
            setCredential(JSON.parse(keepLoginData));
            checkBiometriAfterLogin();
            toolsRef.current.hideLoader();
            clearTimeout(timeOut);
            toolsRef2.current.hideLoader();
          } else {
            setError(true);
            setErrText('Invalid login credentials');
            clearTimeout(timeOut);
            toolsRef.current.hideLoader();
          }
        } else {
          Alert.alert('Failed', 'Fingerprint authentication failed.');
        }
      })
      .catch(error => {
        Alert.alert('Error', 'Fingerprint authentication failed.');
      });
  };

  useEffect(() => {
    const focused = props.navigation.addListener('focus', async () => {
      // toolsRef.current.showLoader();
      checkBiometricForBtn();

      const keepLoginData = await AsyncStorage.getItem('keepLoginData');
      setDataValue(JSON.parse(keepLoginData));

      try {
        const keepLoggedIn = await AsyncStorage.getItem('keepLogin');
        const data = JSON.parse(keepLoggedIn);

        if (data) {
          setKeepLogin(true);
        } else {
          setKeepLogin(false);
        }
      } catch (error) {
        console.log('error', error);
      }

      let res = await globalContext.getUCRD();
      if (res != null && res != undefined && res != false) {
        await globalContext.margeCart();
        toolsRef.current.hideLoader();
        props.navigation.navigate('Home');
      } else {
        toolsRef.current.hideLoader();
      }

      // setCredential({
      //   email: '',
      //   password: '',
      //   companyCode: '',
      //   userType: 'C',
      // });
      setError(false);
    });

    return () => {
      focused();
    };
  }, [props.navigation]);

  const loginTimeOut = () => {
    timeOut = setTimeout(() => {
      toolsRef2.current.alert(
        'Server Busy',
        'Looks like our servers are busy. Please try again in a few minutes or wait',
      );
    }, 20000);
  };

  const changeCredential = (value, which) => {
    if (which === 'email') {
      setCredential(prevState => ({
        ...prevState,
        email: value,
      }));
    }
    if (which === 'password') {
      setCredential(prevState => ({
        ...prevState,
        password: value,
      }));
    }
    if (which === 'companyCode') {
      setCredential(prevState => ({
        ...prevState,
        companyCode: value === '' ? value : value.toString().toUpperCase(),
      }));
    }
  };

  const loginBtnpressed = async () => {
    if (checkValidation()) {
      Keyboard.dismiss();
      toolsRef.current.showLoader();
      loginTimeOut();

      // let data = JSON.stringify({
      //   companyCode: 'C004',
      //   email: 'gm@gm.com',
      //   password: 'demo1234',
      //   userType: 'M',
      // });

      // let config = {
      //   method: 'post',
      //   maxBodyLength: Infinity,
      //   url: 'https://api.garmentsmantra.com/api/login',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   data: data,
      // };

      // axios
      //   .request(config)
      //   .then((response) => {
      //     console.log(JSON.stringify(response.data));
      //   })
      //   .catch((error) => {
      //     console.log(error);
      //   });

      await disPatch(addCartData([]));
      await disPatch(addRemarks(null));
      await disPatch(addPartyName(null));
      console.log('credential', credential);
      let res = await action.loginRequest(credential);

      if (res != false) {
        let resUT = await globalContext.getUT();

        if (
          resUT != null &&
          resUT != undefined &&
          resUT != false &&
          resUT.ISCUSTOMER == res.IsCustomer &&
          resUT.COMPANYCODE == res.CompanyCode
        ) {
          await globalContext.margeCart();
        } else {
          await globalContext.emptyCart();
        }
        await globalContext.setUT({
          ISCUSTOMER: res.IsCustomer,
          COMPANYCODE: res.CompanyCode,
        });
        await globalContext.setUCRD({
          KEY: res.SecurityCode,
          USERID: res.UserID,
          NAME: res.FirstName,
          EMAIL: res.Email,
          PHONE: res.Phone,
          Companylogo: res.Companylogo,
          COMPANY: res.CompanyName == null ? '' : res.CompanyName,
          COMPANYCODE: res.CompanyCode,
          keepLogin: keepLogin,
          ISCUSTOMER: res.IsCustomer,
        });

        checkBiometric();

        toolsRef.current.hideLoader();
        clearTimeout(timeOut);
        toolsRef2.current.hideLoader();
      } else {
        setError(true);
        setErrText('Invalid login credentials');
        clearTimeout(timeOut);
        toolsRef.current.hideLoader();
      }
    }
  };

  const checkValidation = () => {
    if (
      credential.email === '' ||
      credential.email === null ||
      credential.email === undefined
    ) {
      setValidation(prevState => ({
        ...prevState,
        email: true,
        password: false,
        companyCode: false,
      }));
      setError(true);
      setErrText('Please enter your username');
      return false;
    }
    if (
      credential.password === '' ||
      credential.password === null ||
      credential.password === undefined
    ) {
      setValidation(prevState => ({
        ...prevState,
        email: false,
        password: true,
        companyCode: false,
      }));
      setError(true);
      setErrText('Please enter your password');
      return false;
    }
    if (
      credential.companyCode === '' ||
      credential.companyCode === null ||
      credential.companyCode === undefined
    ) {
      setValidation(prevState => ({
        ...prevState,
        email: false,
        password: false,
        companyCode: true,
      }));
      setError(true);
      setErrText('Please enter your company code');
      return false;
    }
    setValidation(prevState => ({
      ...prevState,
      email: false,
      password: false,
      companyCode: false,
    }));
    setError(false);
    setErrText('');
    return true;
  };

  return (
    <View>
      <Tools ref={toolsRef} />
      <Tools ref={toolsRef2} />
      {/* <StatusBar translucent barStyle="light-content" backgroundColor="#000" /> */}
      <KeyboardAwareScrollView keyboardShouldPersistTaps="always">
        <Image source={images.LoginBg} style={style.loginBG} />
        <UI.Container mt={Platform.OS == 'ios' ? 60 : 30}>
          <UI.Flex pt={40} pl={50} pr={50} middle column height={530}>
            <Image source={images.Logo} style={style.logo} />
            {login === true ? (
              <>
                {/* <UI.Text color="#fff" mt={20} size={28} font={fonts.mb}>
                  Login
                </UI.Text> */}
                <UI.Div mt={60} maxwidth="100%" width="100%" minidth="100%">
                  <UI.Input
                    autoCapitalize="none"
                    icontype="a"
                    mb={40}
                    placeholder="User name"
                    icon="user"
                    value={credential?.email}
                    onChangeText={value => {
                      changeCredential(value, 'email');
                    }}
                    styles={validation.email === true ? style.borderRed : null}
                  />
                  <TouchableOpacity
                    style={{
                      marginLeft: 'auto',
                      marginBottom: -20,
                      position: 'relative',
                      zIndex: 1,
                    }}
                    onPress={() => {
                      let value = !passwordVisible;
                      setPasswordVisible(value);
                    }}>
                    {passwordVisible === true ? (
                      <MaterialIcons name="visibility" size={15} color="#548dda" />
                    ) : (
                      <MaterialIcons
                        name="visibility-off"
                        size={15}
                        color="#548dda"
                      />
                    )}
                  </TouchableOpacity>
                  <UI.Input
                    secureTextEntry={!passwordVisible}
                    mb={25}
                    autoCapitalize="none"
                    placeholder="Password"
                    icon="keyboard"
                    value={credential.password}
                    onChangeText={value => {
                      changeCredential(value, 'password');
                    }}
                    styles={
                      validation.password === true ? style.borderRed : null
                    }
                  />
                  <UI.Flex s spaceb width="100%" mt={10}>
                    {/* <UI.Div width="50%">
                      <UI.Input
                        icontype="a"
                        placeholder="Company Code"
                        icon="qrcode"
                        maxLength={5}
                        value={credential.companyCode}
                        onChangeText={value => {
                          changeCredential(value, 'companyCode');
                        }}
                        styles={
                          validation.companyCode === true
                            ? style.borderRed
                            : null
                        }
                      />
                    </UI.Div> */}
                    {/* <UI.Div
                      width="45%"
                      style={{
                        // overflow: 'hidden',
                        // borderWidth: 1,
                        height: 20,
                        marginTop: Platform.OS == 'ios' ? 10 : -15,
                      }}>
                      <Picker
                        selectedValue={credential.userType}
                        style={{
                          color: '#fff',
                          width: Platform.OS == 'ios' ? 180 : 160,
                          marginLeft: Platform.OS == 'ios' ? -20 : 0,
                          height: Platform.OS == 'ios' ? 30 : -10,
                          marginBottom: Platform.OS == 'ios' ? -10 : -10,
                          transform: [{scaleX: 0.9}, {scaleY: 0.9}],
                          // marginTop: 5,
                          bottom: Platform.OS == 'ios' ? '500%' : 0,
                        }}
                        mode="dropdown"
                        onValueChange={(itemValue, itemIndex) =>
                          setCredential(prevState => ({
                            ...prevState,
                            userType: itemValue,
                          }))
                        }>
                      

                        <Picker.Item label="Management" value="M" />
                      </Picker>
                      <UI.Div
                        style={{
                          borderBottomColor: '#fff',
                          borderBottomWidth: 1,
                        }}></UI.Div>
                    </UI.Div> */}
                  </UI.Flex>

                  <UI.Text
                    center
                    mt={10}
                    color="#ce0d4b"
                    style={error === false ? style.none : null}>
                    {errText}
                  </UI.Text>

                  <UI.Button
                    mt={20}
                    text="Login"
                    onPress={loginBtnpressed}></UI.Button>

                  {keepLogin && biometryType ? (
                    <UI.Button
                      mt={10}
                      text={`Login with ${biometryType}`}
                      onPress={loginWithFaceID}
                    />
                  ) : null}

                  {/* <UI.Flex
                    ml={'auto'}
                    mr={'auto'}
                    center
                    p={0}
                    mt={15}
                    style={{width: '90%'}}>
                    <CheckBox
                      style={{flex: 1, marginRight: 30}}
                      onClick={() => {
                        setKeepLogin(!keepLogin);
                      }}
                      isChecked={keepLogin}
                      leftText={'CheckBox'}
                    />
                    <UI.Text mt={2}>
                      Use Face ID or biometrics for quicker and secure future
                      logins?
                    </UI.Text>
                  </UI.Flex> */}
                </UI.Div>
              </>
            ) : null}
          </UI.Flex>
        </UI.Container>

        {/* <UI.Container>
          <UI.Div pt={20} mb={18} pl={50} pr={50}>
            <UI.Text mb={15} center color="#858585">
              Connect with Us
            </UI.Text>
            <UI.Flex spaceb width={160} ml="auto" mr="auto">
              <TouchableOpacity
                onPress={() =>
                  Linking.openURL('https://www.facebook.com/Rebin.Infotech')
                }>
                <Image style={style.social} source={images.Fb} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  Linking.openURL('https://twitter.com/rebininfotech')
                }>
                <Image style={style.social} source={images.Tw} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  Linking.openURL(
                    'https://www.linkedin.com/company/rebin-infotech/about/',
                  )
                }>
                <Image style={style.social} source={images.Ldin} />
              </TouchableOpacity>
            </UI.Flex>
          </UI.Div>
          <UI.Flex center>
            <UI.Text color="#6a7b98" center size={9}>
              By clicking you agree to the
            </UI.Text>
            <TouchableOpacity
              onPress={() =>
                Linking.openURL(
                  'https://www.rebininfotech.com/Terms-Of-Service',
                )
              }>
              <UI.Text font={fonts.mb} color="#6a7b98" size={9} ml={2}>
                Terms & Conditions
              </UI.Text>
            </TouchableOpacity>
          </UI.Flex>

          <UI.Text mt={13} color="#858585" font={fonts.mm} center size={9}>
            Powered by Rebin Infotech
          </UI.Text>
          <UI.Text mt={13} color="#858585" font={fonts.mm} center size={9}>
            V - {DeviceInfo.getVersion()}
          </UI.Text>
        </UI.Container> */}
      </KeyboardAwareScrollView>
    </View>
  );
};

const style = StyleSheet.create({
  loginBG: {
   height: Platform.OS == 'ios' ? 600 : 530,
    width: '100%',
    resizeMode: 'cover',
    position: 'absolute',
    top: 0,
    left: 0,
    
    
  },
  logo: {
    height: 84,
    width: 160,
    resizeMode: 'stretch',
  },
  social: {
    height: 40,
    width: 41,
    resizeMode: 'stretch',
  },
  borderRed: {
    borderBottomColor: '#fb95b6',
  },
  none: {
    display: 'none',
  },
});

export default Login;
