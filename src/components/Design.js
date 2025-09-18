import {StyleSheet} from 'react-native';
import {
  widthPercentageToDP as w,
  heightPercentageToDP as h,
} from 'react-native-responsive-screen';
import * as allimages from './Images';

export const colors = {
  blue: '#548dda',
  pink: '#ac8ce3',
  grey: '#848484',
  darkgrey: '#505050',
  white: '#ffffff',
  violet: '#3698eb', //this is theme color
  tute: '#099fc4',
  black: '#334155',
  orange: '#FFA725',
  yellow:'#f1cf26'
};
export const fonts = {
  mt: 'Montserrat-Thin',
  ml: 'Montserrat-Light',
  mel: 'Montserrat-ExtraLight',
  mr: 'Montserrat-Regular',
  mm: 'Montserrat-Medium',
  mb: 'Montserrat-Bold',
  msb: 'Montserrat-SemiBold',
  meb: 'Montserrat-ExtraBold',
  mbl: 'Montserrat-Black',
  GM: 'GM',
};
export const images = allimages;
export const screen = {
  h: h,
  w: w,
};
export const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginLeft: 'auto',
    marginRight: 'auto',
    maxWidth: '95%',
  },
  maxWidth: {
    maxWidth: 385,
  },
  flex: {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    flexDirection: 'row',
    flexWrap: 'nowrap',
    position: 'relative',
  },
  flexColumn: {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    position: 'relative',
  },
});
