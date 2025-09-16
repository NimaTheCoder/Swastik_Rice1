import React from 'react';
import {
  TouchableOpacity,
  Image,
  Linking,
  Alert,
  StyleSheet,
  Platform,
} from 'react-native';
import * as UI from '../components/UI/UI';
import _Layout from '../components/_Layout';

import {images, fonts, colors} from '../components/Design';
import DeviceInfo from 'react-native-device-info';
import Global from '../utility/Global';

let timeOut;

export default class Login extends Global {
  constructor(props) {
    super(props);
    this.state = {
      cartCount: 0,
      updateAvailable: false,
    };
  }

  componentDidMount() {
    this.checkForUpdate();
  }

  checkAndUpdate = async () => {
    try {
      const updateAvailable = await checkForUpdate(); // Function to check for updates
      if (updateAvailable) {
        // Display a modal or message to inform the user about the update
        Alert.alert(
          'Update Available',
          'A new version of the app is available. Please update to the latest version.',
        );
      }
    } catch (error) {
      console.error('Error checking for update:', error);
    }
  };

  handleUpdatePress = () => {
    const storeUrl = Platform.select({
      ios: 'https://apps.apple.com/app/6472645457',
      android: 'market://details?id=com.rebin.garmentsmantra',
    });

    Linking.openURL(storeUrl);
  };

  componentDidMount() {
    this._focused = this.props.navigation.addListener('focus', () => {
      let cartCount = this.getCartCount();
      this.setState({
        cartCount: cartCount,
      });
    });
  }
  componentWillUnmount() {
    this._focused();
  }
  render() {
    return (
      <_Layout
        title="About Garments Mantra"
        cartCount={this.state.cartCount}
        {...this.props}>
        <UI.Flex column center middle style={{flex: 1}}>
          <Image source={images.Logo} style={style.logo} />

          <UI.Text
            mb={20}
            mt={20}
            size={15}
            font={fonts.mb}
            color={colors.violet}>
            Your Current App Version {DeviceInfo.getVersion()}
          </UI.Text>

          <UI.ButtonViolet
            onPress={this.handleUpdatePress}
            width="80%"
            text="CHECK FOR UPDATES"
          />
        </UI.Flex>
      </_Layout>
    );
  }
}

const style = StyleSheet.create({
  loginBG: {
    height: 530,
    width: '100%',
    resizeMode: 'stretch',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  logo: {
    height: 78,
    width: 110,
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

// export default (props) => {
//     return (
//         <GlobalContext.Consumer>
//             {
//                 context => (
//                     <_Layout {...props}>
//                         <UI.Div>
//                             <TouchableOpacity activeOpacity={.5} onPress={() => {
//                                 //console.log(context)
//                                 context.showLoader()
//                             }}>
//                                 <UI.Text>
//                                     sdfdsa daedadsadsadsadsa
//                             </UI.Text>
//                             </TouchableOpacity>
//                         </UI.Div>
//                     </_Layout>
//                 )
//             }

//         </GlobalContext.Consumer>
//     )
// }
