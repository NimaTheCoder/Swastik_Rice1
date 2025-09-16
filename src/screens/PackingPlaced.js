import React, {useContext, useEffect, useState} from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  PermissionsAndroid,
  View,
  Alert,
  Platform,
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import Share from 'react-native-share';
import * as UI from '../components/UI/UI';
import _Layout from '../components/_Layout';

import {colors, fonts, images} from '../components/Design';
import {useRoute} from '@react-navigation/native';
import {asCalendarConsumer} from 'react-native-calendars';
import RNFetchBlob from 'rn-fetch-blob';
import {useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GlobalContext from '../context/GlobalContext';
import {SVGComponents} from '../components/UI/SVGComponents';

const PackingPlaced = props => {
  const values = useRoute();
  const {mobileNo, partyName} = useSelector(state => state.count);
  const [companyName, setcompanyName] = useState();

  const globalContext = useContext(GlobalContext);

  //   useEffect(() => {
  //     const useData = async () => {
  //       let res = await globalContext.getUCRD();
  //       setcompanyName(res?.COMPANY);
  //     };
  //     return useData();
  //   }, []);

  const actualDownload = async () => {
    const {dirs} = RNFetchBlob.fs;
    await RNFetchBlob.config({
      fileCache: true,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        mediaScannable: true,
        title: `Sales-Order.pdf`,
        path: `${dirs.DownloadDir}/Sales-Order.pdf`,
      },
    })
      .fetch('GET', `${values?.params?.pdfurl}`, {})
      .then(res => {
        console.log('The file saved to Sales-Order.pdf', res.path());
        Alert.alert('', 'File saved ');
      })
      .catch(e => {
        console.log('error download', e);
      });
  };

  const DownloadPDf = async () => {
    // const {dirs} = RNFetchBlob.fs;
    // try {
    //   await RNFetchBlob.config({
    //     fileCache: true,
    //     addAndroidDownloads: {
    //       useDownloadManager: true,
    //       notification: true,
    //       mediaScannable: true,
    //       title: `Sales-Order.pdf`,
    //       path: `${dirs.DownloadDir}/Sales-Order.pdf`,
    //     },
    //   })
    //     .fetch('GET', `${values.params.pdfurl}`)
    //     .then((res) => {
    //       // console.log('The file saved to Sales-Order.pdf', res.path());
    //       Alert.alert('', 'File saved ');
    //     })
    //     .catch((e) => {
    //       console.log('error download', e);
    //     });
    // } catch (error) {
    //   console.log('error', error);
    // }
    // actualDownload();
    // try {
    //   const granted = await PermissionsAndroid.request(
    //     PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
    //   );
    //   if (granted == PermissionsAndroid.RESULTS.GRANTED) {
    //     actualDownload();
    //   } else {
    //     Alert.alert(
    //       'Permission Denied!',
    //       'You need to give storage permission to download the file',
    //     );
    //   }
    // } catch (err) {
    //   console.warn(err);
    // }
  };

  // console.log('values.params.pdf', values.params.pdf);

  // const cName = companyName?.split(' ').length > 10 ? companyName?.split(' ').slice(0, 10).join(' ') + ' ...' : companyName
  // const pName = partyName?.split(' ').length > 10 ? partyName?.split(' ').slice(0, 10).join(' ') + ' ...' : partyName

  // console.log('cName', cName.length,pName.length)

  const shareCat = async () => {
    if (Platform.OS === 'ios') {
      const fileName = 'sales_order.pdf';

      const base64Data = values?.params?.pdf;
      const filePath = `${RNFetchBlob.fs.dirs.DocumentDir}/${fileName}`;
      await RNFetchBlob.fs.writeFile(filePath, base64Data, 'base64');

      const shareOptions = {
        title: 'Sales Order ',
        filename: `Sales Order `,
        subject: 'Sales Order ',
        // social: Share.Social.WHATSAPP,
        // whatsAppNumber: `91${mobileNo}`,
        type: 'application/pdf',
        url: `file://${filePath}`,

        // message: `asd from asd has shared the below catalog for you to view via Garments Mantra, You can also view it on web from the link on the catalog.`,
        // url: `data:application/pdf;base64,${values.params.pdf}`,
      };
      try {
        await Share.open(shareOptions);
      } catch (error) {
        console.log(error);
      }
    } else {
      const shareOptions = {
        title: 'Sales Order',
        filename: `${companyName}_${partyName}`,
        subject: 'Sales Order',
        social: Share.Social.WHATSAPP,
        whatsAppNumber: `91${mobileNo}`,

        // message: `asd from asd has shared the below catalog for you to view via Garments Mantra, You can also view it on web from the link on the catalog.`,
        url: `data:application/pdf;base64,${values?.params?.pdf}`,
      };
      try {
        await Share.open(shareOptions);
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <_Layout title="Order Placed" {...props}>
      <UI.Container p={15}>
        <UI.Flex column height="90%" width="100%" center middle>
          <SVGComponents />
          <UI.Text
            mt={50}
            size={24}
            center
            color={colors.violet}
            font={fonts.mb}>
            Your packing has been{'\n'} successfully created!
          </UI.Text>
          <UI.ButtonViolet
            mt={50}
            pt={12}
            pb={12}
            width="80%"
            text="CREATE NEW PACKING"
            onPress={() => props.navigation.navigate('Packing')}
          />
          <UI.ButtonViolet
            mt={30}
            pt={12}
            pb={12}
            width="60%"
            text="DISPATCH"
            onPress={() => props.navigation.navigate('Dashboard')}
          />
          <UI.Flex
            middle
            mt={30}
            center
            //   width={60}
            //   minwidth={60}
            //   maxwidth={60}
            style={style.borderLeft}>
            <TouchableOpacity activeOpacity={0.6} onPress={() => shareCat()}>
              <UI.Flex middle>
                <UI.Div pr={20}>
                  <Entypo name="share" color="#6993b7" size={30} />
                  <UI.Text font={fonts.mm} size={13} mt={2} color="#777">
                    Share
                  </UI.Text>
                </UI.Div>
              </UI.Flex>
            </TouchableOpacity>
            {/* <TouchableOpacity activeOpacity={0.6} onPress={() => DownloadPDf()}>
              <UI.Flex middle center>
                <UI.Div>
                  <View
                    style={{
                      justifyContent: 'center',
                      marginLeft: 'auto',
                      marginRight: 'auto',
                    }}>
                    <Entypo name="download" color="#6993b7" size={30} />
                  </View>
                  <UI.Text center font={fonts.mm} size={13} mt={2} color="#777">
                    Download
                  </UI.Text>
                </UI.Div>
              </UI.Flex>
            </TouchableOpacity> */}
          </UI.Flex>
        </UI.Flex>
      </UI.Container>
    </_Layout>
  );
};
export default PackingPlaced;
const style = StyleSheet.create({
  bag: {
    resizeMode: 'stretch',
  },
});
