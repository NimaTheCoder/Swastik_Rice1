import React from 'react';
import {TouchableOpacity, StyleSheet, Share} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {fonts} from '../components/Design';
import * as UI from '../components/UI/UI';

const Footer = props => {
  return (
    <UI.Flex style={style.btTab}>
      <TouchableOpacity
        activeOpacity={0.6}
        style={{width: '50%', backgroundColor: '#fff'}}
        onPress={() => {
          if (props.refreshCatalogue != undefined) {
            props.refreshCatalogue();
          } else {
            props.navigation.navigate('Catalogue', {sync: true});
          }
        }}>
        <UI.Flex column middle>
          <AntDesign name="sync" size={18} color="#8f8f8f" />
          <UI.Text mt={5} font={fonts.mm} size={11} color="#8f8f8f">
            Refresh
          </UI.Text>
        </UI.Flex>
      </TouchableOpacity>
      {/* <TouchableOpacity activeOpacity={.6} style={{ width: '20%', backgroundColor: '#fff' }}>
                <UI.Flex column middle>
                    <MaterialCommunityIcons name="format-list-text" size={18} color="#8f8f8f" />
                    <UI.Text mt={5} font={fonts.mm} size={11} color="#8f8f8f">
                        Order Book
                </UI.Text>
                </UI.Flex>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={.6} style={{ width: '20%', backgroundColor: '#fff' }}>
                <UI.Flex column middle>
                    <MaterialCommunityIcons name="card-text-outline" size={18} color="#8f8f8f" />
                    <UI.Text mt={5} font={fonts.mm} size={11} color="#8f8f8f">
                        Bills
                </UI.Text>
                </UI.Flex>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={.6} style={{ width: '20%', backgroundColor: '#fff' }}>
                <UI.Flex column middle>
                    <MaterialCommunityIcons name="text-subject" size={18} color="#8f8f8f" />
                    <UI.Text mt={5} font={fonts.mm} size={11} color="#8f8f8f">
                        Report
                </UI.Text>
                </UI.Flex>
            </TouchableOpacity> */}
      <TouchableOpacity
        activeOpacity={0.6}
        style={{width: '50%', backgroundColor: '#fff'}}
        onPress={async () => {
          try {
            let response = await AsyncStorage.getItem('UCRD');
            const data = JSON.parse(response);
            let comName = data.COMPANY;
            let userName = data.NAME;
            const result = await Share.share({
              title: 'Garment Mantra',
              subject: 'Garment Mantra',
              message: `Start Ordering stylish and favorite garments from the comfort of your mobile. ${userName} from ${comName} has shared Garments Mantra app with you.Now, Manage Your Inventory and Control Costs for your entire Manufacturing Process with ease.`,
              //url: 'https://garmentmantra.goldenbuzz.in/'
            });

            if (result.action === Share.sharedAction) {
              if (result.activityType) {
                // shared with activity type of result.activityType
              } else {
                // shared
              }
            } else if (result.action === Share.dismissedAction) {
              // dismissed
            }
          } catch (error) {
            alert(error.message);
          }
        }}>
        <UI.Flex column middle>
          <AntDesign name="sharealt" size={18} color="#8f8f8f" />
          <UI.Text mt={5} font={fonts.mm} size={11} color="#8f8f8f">
            Share
          </UI.Text>
        </UI.Flex>
      </TouchableOpacity>
    </UI.Flex>
  );
};

export default Footer;
const style = StyleSheet.create({
  btTab: {
    position: 'relative',
    height: 60,
    top: 1,
    paddingTop: 10,
    paddingBottom: 20,
    backgroundColor: '#fcfcfc',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    borderColor: 'transparent',
    borderWidth: 1,
    elevation: 10,
  },
});
