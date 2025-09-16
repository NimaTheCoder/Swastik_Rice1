import React from 'react';
import {Text, View, TouchableOpacity, Image, StyleSheet} from 'react-native';
import Swiper from 'react-native-swiper';
import * as UI from '../components/UI/UI';
import {fonts, images, screen} from '../components/Design';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch} from 'react-redux';
import {firsttimeUser} from '../redux/reducerSlice/SampleSlice';

let currentIndex = 0;
const Welcome = props => {
  const disPatch = useDispatch();
  const swiperRef = React.createRef();
  try {
    AsyncStorage.setItem(
      'Welcome',
      JSON.stringify({
        gone: true,
      }),
    );
  } catch (Ex) {
    console.log(Ex);
  }
  return (
    <LinearGradient
      start={{x: 0.8, y: 0}}
      locations={[0, 0.9]}
      end={{x: 0, y: 0}}
      colors={['#accfff', '#b0a7e1']}
      style={{flex: 1}}>
      <UI.Flex spaceb width="100%" style={style.button}>
        <TouchableOpacity
          onPress={() => {
            currentIndex = 0;
            disPatch(firsttimeUser(false));
            props.navigation.navigate('Home');
          }}>
          <UI.Text color="#adadad" ml={20} size={16} font={fonts.mm}>
            Skip
          </UI.Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            if (!!swiperRef) {
              //let indexx = swiperRef.current._reactInternalFiber._debugOwner.index + 1;
              if (currentIndex == 2) {
                currentIndex = 0;
                disPatch(firsttimeUser(false));
                props.navigation.navigate('Home');
              } else {
                swiperRef.current.scrollBy(
                  currentIndex == '' ? 1 : currentIndex,
                );
              }
            }
          }}>
          <UI.Text color="#738fbc" mr={20} size={16} font={fonts.mm}>
            Next
          </UI.Text>
        </TouchableOpacity>
      </UI.Flex>

      <View style={style.container}>
        <Swiper
          ref={swiperRef}
          style={style.wrapper}
          onIndexChanged={index => {
            if (currentIndex == 1 && index == 0) {
              currentIndex = 0;
              setTimeout(() => {
                disPatch(firsttimeUser(false));
                props.navigation.navigate('Home');
              }, 10);
            } else {
              currentIndex = index;
            }
          }}
          dot={<UI.Div style={style.dot} />}
          activeDot={<UI.Div style={style.activeDot} />}
          paginationStyle={style.pagination}>
          <UI.Div
            style={style.slide}
            title={
              <Text numberOfLines={1}>Aussie tourist dies at Bali hotel</Text>
            }>
            <UI.Container height={screen.h('100%') - 90}>
              <UI.Flex height="100%" width="100%" middle center column>
                <Image source={images.LogoBlack} style={style.logo} />
                <UI.Text
                  mt={60}
                  mb={-5}
                  size={25}
                  color="#fff"
                  font={fonts.mb}
                  upper>
                  A Smart
                </UI.Text>
                <UI.Text mb={-5} size={32} color="#fff" font={fonts.mb} upper>
                  Digital Assistant
                </UI.Text>
                <UI.Text mb={50} color="#fff" font={fonts.mm}>
                  for Apparel Manufactures, Traders, and Karigars
                </UI.Text>
                <Image source={images.LandingCart} />
                <UI.Text mt={20} size={13} color="#fff" font={fonts.mb} upper>
                  Dress & Suits | Kurtis | Fabric | Garments
                </UI.Text>
                <UI.Text mt={10} size={13} color="#fff" font={fonts.mb} upper>
                  Sarees | Nighties | Or any other Apparel
                </UI.Text>
              </UI.Flex>
            </UI.Container>
          </UI.Div>

          <UI.Div
            style={style.slide}
            title={
              <Text numberOfLines={1}>Why Stone split from Garfield</Text>
            }>
            <UI.Container height={screen.h('100%') - 90}>
              <UI.Flex height="100%" width="100%" middle center column>
                <UI.Text mt={10} size={50} color="#fff" font={fonts.mb} upper>
                  Features
                </UI.Text>

                <UI.Flex
                  l="7.5%"
                  middle
                  mt={30}
                  width="85%"
                  ml="auto"
                  mr="auto">
                  <UI.Flex
                    column
                    center
                    width="50%"
                    maxwidth="50%"
                    minwidth="50%">
                    <UI.Icon name="H" size={60} color="#fff" />
                    <UI.Text mt={5} color="#fff" size={16} font={fonts.mm}>
                      Design{'\n'}Catalogue
                    </UI.Text>
                  </UI.Flex>
                  <UI.Flex
                    column
                    center
                    width="50%"
                    maxwidth="50%"
                    minwidth="50%">
                    <UI.Icon name="I" size={60} color="#fff" />
                    <UI.Text mt={5} color="#fff" size={16} font={fonts.mm}>
                      Sales{'\n'}Orders
                    </UI.Text>
                  </UI.Flex>
                </UI.Flex>

                <UI.Flex
                  l="7.5%"
                  middle
                  mt={15}
                  width="85%"
                  ml="auto"
                  mr="auto">
                  <UI.Flex
                    column
                    center
                    width="50%"
                    maxwidth="50%"
                    minwidth="50%">
                    <UI.Icon name="L" size={60} color="#fff" />
                    <UI.Text mt={5} color="#fff" size={16} font={fonts.mm}>
                      Packing and{'\n'}Dispatch
                    </UI.Text>
                  </UI.Flex>
                  <UI.Flex
                    column
                    center
                    width="50%"
                    maxwidth="50%"
                    minwidth="50%">
                    <UI.Icon name="N" size={60} color="#fff" />
                    <UI.Text mt={5} color="#fff" size={16} font={fonts.mm}>
                      Business{'\n'}Insights
                    </UI.Text>
                  </UI.Flex>
                </UI.Flex>
              </UI.Flex>
            </UI.Container>
          </UI.Div>
        </Swiper>
      </View>
    </LinearGradient>
  );
};
export default Welcome;

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  slide: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  button: {
    position: 'absolute',
    zIndex: 1,
    bottom: 17,
  },
  dot: {
    backgroundColor: '#dadada',
    width: 12,
    height: 12,
    borderRadius: 12,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
  },
  activeDot: {
    backgroundColor: '#b2b1fb',
    width: 12,
    height: 12,
    borderRadius: 12,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
  },
  pagination: {
    position: 'absolute',
    height: 60,
    paddingTop: 20,
    paddingBottom: 20,
    backgroundColor: '#fcfcfc',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    bottom: 0,
    elevation: 5,
    borderColor: 'transparent',
    borderWidth: 1,
  },
  logo: {},
});
