import React, {useContext, useEffect} from 'react';
import Global from '../utility/Global';
import {SafeAreaView, View, ScrollView, StatusBar} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Header from './Header';
import Header2 from './Header2';
import Footer from './Footer';
import axios from 'axios';
import {baseUrl} from '../../baseurl';
import Toast from 'react-native-simple-toast';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  addCartData,
  addPartyName,
  addRemarks,
  loginStatus,
} from '../redux/reducerSlice/SampleSlice';
import {useDispatch} from 'react-redux';
import GlobalContext from '../context/GlobalContext';

const XLayout = props => {
  const dispatch = useDispatch();
  const globalContext = useContext(GlobalContext);

  useEffect(() => {
    setTimeout(() => {
      fetchCatalogsForSharing();
    }, 1500);
  }, []);

  const fetchCatalogsForSharing = async () => {
    try {
      const result = await AsyncStorage.getItem('UCRD');

      axios
        .post(
          `${baseUrl}getcatalogsforsharing`,
          {},
          {
            headers: {
              SecurityCode: JSON.parse(result).KEY,
              CompanyCode: JSON.parse(result).COMPANYCODE,
            },
          },
        )
        .then(res => {
          console.log('res', res);
        })
        .catch(async err => {
          console.log('err', err);
          if (err.response?.status === 401) {
            Toast.show(
              'Session expired. Please log in again.',
              Toast.LONG,
              Toast.TOP,
              ['UIAlertController'],
            );
            await globalContext.clearUCRD();
            dispatch(loginStatus(false));
            dispatch(addCartData(null));
            dispatch(addRemarks(null));
            dispatch(addPartyName(null));
            props.navigation.navigate('Login');
          }
        });
    } catch (error) {
      console.error('Error retrieving UCRD:', error);
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: '#067c99'}}>
      <StatusBar barStyle="light-content" backgroundColor="#067c99" />
      <View style={{flex: 1}}>
        {props.title === undefined ? (
          <Header {...props} />
        ) : (
          <Header2 title={props.headerTitle} {...props} />
        )}

        <LinearGradient
          start={{x: 0.8, y: 0}}
          locations={[0, 0.9]}
          end={{x: 0, y: 0}}
          colors={['#e8f2fe', '#f3f1fe']}
          style={{flex: 1, width: '100%'}}>
          {props.children}
        </LinearGradient>
        {props.footer === true ? <Footer {...props} /> : null}
        {props.tools !== undefined ? props.tools : null}
      </View>
    </View>
  );
};

export default XLayout;
