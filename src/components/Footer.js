import React from 'react';
import {TouchableOpacity, StyleSheet, Share, Linking, Text} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {fonts} from '../components/Design';
import * as UI from '../components/UI/UI';

const Footer = props => {
  return (
    <UI.Div bg={'#e2e8f0'}>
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

              const toBold = text => {
                const charSet = [
                  'a',
                  'b',
                  'c',
                  'd',
                  'e',
                  'f',
                  'g',
                  'h',
                  'i',
                  'j',
                  'k',
                  'l',
                  'm',
                  'n',
                  'o',
                  'p',
                  'q',
                  'r',
                  's',
                  't',
                  'u',
                  'v',
                  'w',
                  'x',
                  'y',
                  'z',
                  'A',
                  'B',
                  'C',
                  'D',
                  'E',
                  'F',
                  'G',
                  'H',
                  'I',
                  'J',
                  'K',
                  'L',
                  'M',
                  'N',
                  'O',
                  'P',
                  'Q',
                  'R',
                  'S',
                  'T',
                  'U',
                  'V',
                  'W',
                  'X',
                  'Y',
                  'Z',
                  '0',
                  '1',
                  '2',
                  '3',
                  '4',
                  '5',
                  '6',
                  '7',
                  '8',
                  '9',
                  '!',
                  '?',
                  '.',
                  ',',
                  '"',
                  "'",
                ];
                const targetCharSet = [
                  '𝐚',
                  '𝐛',
                  '𝐜',
                  '𝐝',
                  '𝐞',
                  '𝐟',
                  '𝐠',
                  '𝐡',
                  '𝐢',
                  '𝐣',
                  '𝐤',
                  '𝐥',
                  '𝐦',
                  '𝐧',
                  '𝐨',
                  '𝐩',
                  '𝐪',
                  '𝐫',
                  '𝐬',
                  '𝐭',
                  '𝐮',
                  '𝐯',
                  '𝐰',
                  '𝐱',
                  '𝐲',
                  '𝐳',
                  '𝐀',
                  '𝐁',
                  '𝐂',
                  '𝐃',
                  '𝐄',
                  '𝐅',
                  '𝐆',
                  '𝐇',
                  '𝐈',
                  '𝐉',
                  '𝐊',
                  '𝐋',
                  '𝐌',
                  '𝐍',
                  '𝐎',
                  '𝐏',
                  '𝐐',
                  '𝐑',
                  '𝐒',
                  '𝐓',
                  '𝐔',
                  '𝐕',
                  '𝐖',
                  '𝐗',
                  '𝐘',
                  '𝐙',
                  '𝟎',
                  '𝟏',
                  '𝟐',
                  '𝟑',
                  '𝟒',
                  '𝟓',
                  '𝟔',
                  '𝟕',
                  '𝟖',
                  '𝟗',
                  '❗',
                  '❓',
                  '.',
                  ',',
                  '"',
                  "'",
                ];
                const textArray = text.split('');
                let boldText = '';
                textArray.forEach(letter => {
                  const index = charSet.findIndex(
                    _letter => _letter === letter,
                  );
                  if (index !== -1) {
                    boldText = boldText + targetCharSet[index];
                  } else {
                    boldText = boldText + letter;
                  }
                });
                return boldText;
              };
              // const storeUrl = Platform.select({
              //   ios: ' https://apps.apple.com/app/idyourappid',
              //   // android: 'market://details?id=com.rebin.garmentsmantra',
              // });
              const result = await Share.share({
                title: 'Garment Mantra',
                subject: 'Garment Mantra',
                message: `Take Charge of Your Garments Business!
               ${toBold(userName)} from ${toBold(
                  data.COMPANY,
                )} introduces the Garments Mantra app – your ultimate tool to track inventory and cut costs in real time.
              Download now and simplify your workflow!
              Android- https://play.google.com/store/apps/details?id=com.rebin.garmentsmantra
              IOS- https://apps.apple.com/app/6472645457`,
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
    </UI.Div>
  );
};

export default Footer;
const style = StyleSheet.create({
  btTab: {
    position: 'relative',
    height: 60,
    top: 0,
    paddingTop: 10,
    paddingBottom: 20,
    backgroundColor: '#fcfcfc',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderColor: 'transparent',
    borderWidth: 1,
    elevation: 10,
  },
});
