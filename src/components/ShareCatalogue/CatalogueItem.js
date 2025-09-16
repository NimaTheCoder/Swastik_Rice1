import React from 'react';
import {TouchableOpacity, StyleSheet, Platform} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import {colors, fonts, images} from '../Design';
import * as UI from '../UI/UI';

import _Catalogue from '../../../BAL/_Catalogue';

import Share from 'react-native-share';

import Image from 'react-native-image-progress';
import ProgressBar from 'react-native-progress/Bar';
import RNFetchBlob from 'rn-fetch-blob';

const reader = new FileReader();
const shareCat = async (id, catalogName, props) => {
  props.openLoader();
  const result = await new _Catalogue().getShareCataloguePDF(id);

  if (result != false) {
    console.log('result.pdf', result.pdf);
    if (Platform.OS == 'ios') {
      let response = await props._getUCRD();
      let comName = response.COMPANY;
      let userName = response.NAME;
      const fileName = `${catalogName}.pdf`;

      const base64Data = result.pdf;
      const filePath = `${RNFetchBlob.fs.dirs.DocumentDir}/${fileName}`;
      await RNFetchBlob.fs.writeFile(filePath, base64Data, 'base64');

      const shareOptions = {
        title: catalogName,
        filename: catalogName,
        subject: catalogName,
        // social: Share.Social.WHATSAPP,
        // whatsAppNumber: `91${mobileNo}`,
        message: `${userName} from ${comName} has shared the below catalog for you to view via Garments Mantra, You can also view it on web from the link on the catalog.`,

        type: 'application/pdf',
        url: `file://${filePath}`,

        // message: `asd from asd has shared the below catalog for you to view via Garments Mantra, You can also view it on web from the link on the catalog.`,
        // url: `data:application/pdf;base64,${values.params.pdf}`,
      };
      try {
        await Share.open(shareOptions);
        props.closeLoader();
      } catch (error) {
        props.closeLoader();
        console.log(error);
      }
      props.closeLoader();
    } else {
      const file = 'data:application/pdf;base64,' + result.pdf;
      let response = await props._getUCRD();
      let comName = response.COMPANY;
      let userName = response.NAME;
      const shareOptions = {
        title: catalogName,
        filename: catalogName,
        subject: catalogName,
        message: `${userName} from ${comName} has shared the below catalog for you to view via Garments Mantra, You can also view it on web from the link on the catalog.`,
        url: file,
      };
      props.closeLoader();
      try {
        const ShareResponse = await Share.open(shareOptions);
      } catch (error) {
        console.log(error);
      }
    }
  } else {
    props.closeLoader();
  }
};

const ProductItem = props => {
  return (
    <UI.Flex spaceb style={style.productBox} p={10} mb={10}>
      <TouchableOpacity
        onPress={() => {
          props.navigation.navigate('PDFCatalogue', {
            PDFobj: {
              Name: props.catalogName,
              id: props.id,
            },
          });
        }}>
        <UI.Flex>
          <UI.Div
            width={80}
            maxwidth={80}
            minwidth={80}
            height={60}
            o={5}
            style={{overflow: 'hidden'}}>
            {props.catalogImage != null ? (
              <Image
                indicator={ProgressBar}
                source={{uri: props.catalogImage}}
                style={style.productImage}
              />
            ) : (
              <Image source={images.NoImage} style={style.productImage}></Image>
            )}
          </UI.Div>
          <UI.Div pl={10} width="60%" minwidth="60%" maxwidth="60%">
            <UI.Text line={1} font={fonts.mb} size={15} color={colors.violet}>
              {props.catalogName}
            </UI.Text>
            <UI.Text font={fonts.mm} size={13} color="#585858">
              Price : {props.price}
            </UI.Text>
          </UI.Div>
        </UI.Flex>
      </TouchableOpacity>
      <UI.Flex
        middle
        center
        width={60}
        minwidth={60}
        maxwidth={60}
        style={style.borderLeft}>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
            shareCat(props.id, props.catalogName, props);
          }}>
          <UI.Flex middle column>
            <Entypo name="share" color="#6993b7" size={20} />
            <UI.Text font={fonts.mm} size={11} mt={2} color="#777">
              Share
            </UI.Text>
          </UI.Flex>
        </TouchableOpacity>
      </UI.Flex>
    </UI.Flex>
  );
};

export default ProductItem;

export const style = StyleSheet.create({
  productBox: {
    elevation: 2,
    borderColor: 'transparent',
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: '#fff',
    width: '100%',
  },
  productImage: {
    height: '100%',
    width: '100%',
  },
  borderLeft: {
    borderLeftColor: '#ddd',
    borderLeftWidth: 1,
  },
});
