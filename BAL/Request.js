import {Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import {
  addCartData,
  addPartyName,
  addRemarks,
  loginStatus,
} from '../src/redux/reducerSlice/SampleSlice';
import {useDispatch} from 'react-redux';
export default async (URL, KEY, TYPE, BODY) => {
  let header = {
    'Content-Type': 'application/json',
  };
  const result = await AsyncStorage.getItem('UCRD');

  try {
    header['SecurityCode'] = JSON.parse(result).KEY;
    console.log('SecurityCode', JSON.parse(result).KEY);
  } catch (ex) {}
  try {
    console.log('CompanyCode', JSON.parse(result).COMPANYCODE);
    header['CompanyCode'] = JSON.parse(result).COMPANYCODE;
  } catch (ex) {}

  return fetch(URL, {
    method: TYPE,
    cache: 'no-cache',
    redirect: 'follow',
    referrerPolicy: 'no-referrer',
    headers: {...header},
    body: BODY,
  })
    .then(async response => {
      console.log('-------------------->response=================>', response);
      if (response.status == 401) {
        // Alert.alert('', 'Please logout and login again');
        return false;
      } 
      else if (response.status == 400) {
        return response;
      } else {
        return response.status == 200 ? response : false;
      }
    })
    .then(response => {
      console.log('response', response)
      if (response != null && response != undefined && response != false) {
        return response.json();
      } else {
        return false;
      }
    })
    .catch(error => {
      console.log('error for Request');
      // console.log(URL);
      console.log(error);
      return false;
    });
};
