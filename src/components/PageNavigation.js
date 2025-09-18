import React from 'react';
import Global from '../utility/Global';
import {
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Linking,
  Platform,
  LayoutAnimation,
  Animated,
  Share,
} from 'react-native';
import {createDrawerNavigator} from '@react-navigation/drawer';
// Feather
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';

import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

import Octicons from 'react-native-vector-icons/Octicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import {colors, fonts, screen} from '../components/Design';
import * as UI from '../components/UI/UI';

//Screens
import Catalogue from '../screens/Catalogue';
import CatalogueDetails from '../screens/CatalogueDetails';
import Cart from '../screens/Cart';
import PartyDetails from '../screens/PartyDetails';
import OrderPlaced from '../screens/OrderPlaced';
import FilterCatalogue from '../screens/FilterCatalogue';
import ShareCatalogue from '../screens/ShareCatalogue';
import About from '../screens/About';
import PDFCatalogue from '../screens/PDFCatalogue';
import DispatchChallans from '../screens/DispatchChallans';
import MyOrder from '../screens/MyOrder';
import MyOrderDetails from '../screens/MyOrderDetails';
import OrderDetailsViewer from '../screens/OrderDetailsViewer';
import CreateNewOrder from '../screens/CreateNewOrder';
import Scan from '../screens/Scan';
import ProductDetails from '../screens/productDetails';
import CartsAllProducts from '../screens/CartsAllProducts.js';
import {useDispatch} from 'react-redux';
import {
  addCartData,
  addPartyName,
  addRemarks,
  loginStatus,
} from '../redux/reducerSlice/SampleSlice';
import AllDesign from '../screens/ALlOrders';
import Dashboard from '../screens/Dashboard.js';
import ScanUsingDesignNo from '../screens/ScanUsingDesignNo.js';
import CartPage from './Cart/CartPage.js';
import ScanForEditOrder from '../screens/ScanForEditOrder.js';
import ScanForeditOrderDesignNO from '../screens/ScanForeditOrderDesignNO.js';
import Report from '../screens/Report.js';
import Packing from '../screens/Packing.js';
import PackingDetails from '../screens/PackingHome.js';
import ChooseDesignForPacking from '../screens/ChooseDesignForPacking.js';
import AllOrderPacking from '../screens/AllOrderPacking.js';

import PackingPlaced from '../screens/PackingPlaced.js';
import PackingOrderDetails from '../screens/PackingOrderDetails.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {customerView, managementView} from './SideBarJson.js';
import PendingGoodsFactoryNextProcess from '../screens/PendingGoodsFactoryNextProcess.js';
import PendingReceiveJobWorkers from '../screens/PendingReceiveJobWorkers.js';
import {createStackNavigator} from '@react-navigation/stack';
import ViewOrders from './Cart/ViewOrders.js';
import FallbackScreen from '../screens/FallbackScreen.js';
import CartScreen from '../screens/CartScreen.js';

const DrawerStack = createStackNavigator();

const DrawerStackScreens = () => (
  <DrawerStack.Navigator screenOptions={{headerShown: false}}>
    {/* <DrawerStack.Screen name="Dashboard" component={Dashboard} /> */}
    <DrawerStack.Screen name="CreateNewOrder" component={CreateNewOrder} />

    <DrawerStack.Screen name="Catalogue" component={Catalogue} />
    <DrawerStack.Screen name="CatalogueDetails" component={CatalogueDetails} />
    <DrawerStack.Screen name="Cart" component={Cart} />
    <DrawerStack.Screen name="CartScreen" component={CartScreen} />

    {/* Add more screens if you want them to be inside drawer navigation stack */}

    <DrawerStack.Screen name="allDesign" component={AllDesign} />

    {/* ALlOrders */}
    <DrawerStack.Screen name="PartyDetails" component={PartyDetails} />
    <DrawerStack.Screen name="OrderPlaced" component={OrderPlaced} />
    <DrawerStack.Screen name="FilterCatalogue" component={FilterCatalogue} />
    <DrawerStack.Screen name="ShareCatalogue" component={ShareCatalogue} />
    <DrawerStack.Screen name="About" component={About} />
    <DrawerStack.Screen name="PDFCatalogue" component={PDFCatalogue} />
    <DrawerStack.Screen name="DispatchChallans" component={DispatchChallans} />
    <DrawerStack.Screen name="MyOrder" component={MyOrder} />
    <DrawerStack.Screen name="ViewOrders" component={ViewOrders} />
    <DrawerStack.Screen name="FallbackScreen" component={FallbackScreen} />
    <DrawerStack.Screen name="MyOrderDetails" component={MyOrderDetails} />
    <DrawerStack.Screen name="AllOrderPacking" component={AllOrderPacking} />
    <DrawerStack.Screen
      name="ChooseDesignForPacking"
      component={ChooseDesignForPacking}
    />
    <DrawerStack.Screen name="PackingHome" component={PackingDetails} />
    <DrawerStack.Screen
      name="OrderDetailsViewer"
      component={OrderDetailsViewer}
    />
    {/* <DrawerStack.Screen name="CreateNewOrder" component={CreateNewOrder} /> */}
    <DrawerStack.Screen name="Scan" component={Scan} />
    <DrawerStack.Screen
      name="ScanUsingDesignNo"
      component={ScanUsingDesignNo}
    />
    <DrawerStack.Screen name="ProductDetails" component={ProductDetails} />
    <DrawerStack.Screen name="CartsAllProducts" component={CartsAllProducts} />
    <DrawerStack.Screen name="CartPage" component={CartPage} />
    <DrawerStack.Screen name="ScanForEdit" component={ScanForEditOrder} />
    <DrawerStack.Screen
      name="ScanForEditDesignNo"
      component={ScanForeditOrderDesignNO}
    />
    <DrawerStack.Screen name="Report" component={Report} />
    <DrawerStack.Screen
      name="PendingReceiveJobWorkers"
      component={PendingReceiveJobWorkers}
    />
    <DrawerStack.Screen
      name="PendingGoodsFactoryNextProcess"
      component={PendingGoodsFactoryNextProcess}
    />

    <DrawerStack.Screen name="Packing" component={Packing} />
    <DrawerStack.Screen name="PackingPlaced" component={PackingPlaced} />
    <DrawerStack.Screen
      name="PackingOrderDetails"
      component={PackingOrderDetails}
    />
  </DrawerStack.Navigator>
);

const Drawer = createDrawerNavigator();

export const PageNavigation = () => {
  return <DrawerNavigation />;
};

export const DrawerNavigation = () => {
  const disPatch = useDispatch();
  return (
    <Drawer.Navigator
      screenOptions={{headerShown: false}}
      drawerType="front"
      drawerStyle={{flex: 1, width: 250, backgroundColor: '#eaf1fe'}}
      initialRouteName="HomeStack"
      drawerContent={props => <Nav {...props} disPatch={disPatch} />}>
      <Drawer.Screen name="HomeStack" component={DrawerStackScreens} />
    </Drawer.Navigator>
  );
};
class Nav extends Global {
  constructor(props) {
    super(props);
    this.translateY = new Animated.Value(100);
    this.state = {
      NAME: '',
      PHONE: '',
      ISCUSTOMER: false,
      show: -1,
      sideBarList: [],
    };
  }
  componentDidMount() {
    this.userDetails();
    Animated.timing(this.translateY, {
      toValue: 0,
      duration: 650,
      useNativeDriver: true,
    }).start();
  }
  userDetails = async () => {
    const result = await this.getUCRD();

    this.setState({
      NAME: result.NAME == null ? '?' : result.NAME,
      PHONE: result.PHONE,
      ISCUSTOMER: result.ISCUSTOMER,
    });
    if (result?.ISCUSTOMER) {
      // customerView, managementView

      this.setState({
        sideBarList: customerView,
      });
    } else {
      this.setState({
        sideBarList: managementView,
      });
    }
  };

  showProduct = index => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    this.setState(prevState => ({
      show: prevState.show === index ? -1 : index,
    }));
  };

  handelShareApp = async () => {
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
          const index = charSet.findIndex(_letter => _letter === letter);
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
  };

  render() {
    const {disPatch} = this.props;
    const {sideBarList, show} = this.state;

    return (
      <UI.Div width={'100%'}>
        <ScrollView>
          <UI.Div pl={10} pr={0} pb={0} pt={0}>
            <UI.Flex mt={Platform.OS == 'ios' ? 80 : 40}>
              <TouchableOpacity
                onPress={() => {
                  this.props.navigation.navigate('HomeStack', {
                    screen: 'Dashboard',
                  });
                }}>
                <UI.Flex
                  // ml="auto"
                  // mr="auto"
                  center
                  middle
                  width={80}
                  height={80}
                  bg={colors.yellow}
                  o={100}>
                  <UI.Text color="#fff" size={50} bold upper>
                    {this.state.NAME.substr(0, 1)}
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
              <UI.Div ml={20}>
                <UI.Text
                  mt={20}
                  color={colors.yellow}
                  size={16}
                  font={fonts.mb}>
                  {this.state.NAME}
                </UI.Text>
                <UI.Flex middle mt={5}>
                  <MaterialCommunityIcons
                    name="cellphone-basic"
                    size={20}
                    color={colors.darkgrey}
                    style={{marginRight: 10}}
                  />
                  <UI.Text pr={15} size={12} line={1} style={style.userEmail}>
                    {this.state.PHONE}
                  </UI.Text>
                </UI.Flex>
              </UI.Div>
            </UI.Flex>

            <UI.Div width={'95%'} mr={'auto'} ml="auto" mt={20}>
              {sideBarList?.map((el, index) => (
                <UI.Div key={index} mb={10}>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={() => {
                      if (el.data == null) {
                        this.props.navigation.navigate('HomeStack', {
                          screen: el.headerLink,
                        });
                      } else {
                        this.showProduct(index);
                      }
                    }}
                    style={[
                      {
                        // flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingHorizontal: 20,
                        // padding: 6,
                        // backgroundColor: '#fff',
                      },
                      style.menuItem,
                    ]}>
                    <UI.Flex middle spaceb p={0} m={0}>
                      {el.headerIconName.icon == 'MaterialCommunityIcons' ? (
                        <MaterialCommunityIcons
                          name={el.headerIconName.name}
                          size={el.headerIconName.size}
                          color="#f1CF26"
                        />
                      ) : null}
                      {el.headerIconName.icon == 'MaterialIcons' ? (
                        <MaterialIcons
                          name={el.headerIconName.name}
                          size={el.headerIconName.size}
                          color="#f1CF26"
                        />
                      ) : null}
                      {el.headerIconName.icon == 'AntDesign' ? (
                        <AntDesign
                          name={el.headerIconName.name}
                          size={el.headerIconName.size}
                          color="#f1CF26"
                        />
                      ) : null}
                      {el.headerIconName.icon == 'Feather' ? (
                        <Feather
                          name={el.headerIconName.name}
                          size={el.headerIconName.size}
                          color="#f1CF26"
                        />
                      ) : null}
                      {el.headerIconName.icon == 'FontAwesome6' ? (
                        <FontAwesome6
                          name={el.headerIconName.name}
                          size={el.headerIconName.size}
                          color="#f1CF26"
                        />
                      ) : null}
                      {el.headerIconName.icon == 'Octicons' ? (
                        <Octicons
                          name={el.headerIconName.name}
                          size={el.headerIconName.size}
                          color="#f1CF26"
                        />
                      ) : null}
                      {el.headerIconName.icon == 'Ionicons' ? (
                        <Ionicons
                          name={el.headerIconName.name}
                          size={el.headerIconName.size}
                          color="#f1CF26"
                        />
                      ) : null}
                      <UI.Text ml={10} style={style.menuHeaderText}>
                        {el.headerTitle}
                      </UI.Text>
                    </UI.Flex>

                    {el.data !== null ? (
                      <UI.Flex middle>
                        {show === index ? (
                          <Entypo
                            name="chevron-up"
                            color={colors.grey}
                            size={20}
                          />
                        ) : (
                          <Entypo
                            name="chevron-down"
                            color={colors.grey}
                            size={20}
                          />
                        )}
                      </UI.Flex>
                    ) : null}
                  </TouchableOpacity>

                  {show === index && (
                    <UI.Div>
                      {el.data &&
                        el.data.map((item, inx) => (
                          <TouchableOpacity
                            key={inx}
                            style={{marginLeft: 20}}
                            activeOpacity={0.8}
                            onPress={() => {
                              if (item.link == true) {
                                Linking.openURL(item.screen);
                              } else {
                                this.props.navigation.navigate('HomeStack', {
                                  screen: item.screen,
                                });
                              }
                            }}>
                            <UI.Flex middle style={style.menuItem}>
                              {/* {item.iconName.icon ==
                              'MaterialCommunityIcons' ? (
                                <MaterialCommunityIcons
                                  name={item.iconName.name}
                                  size={item.iconName.size}
                                  color="#f1CF26"
                                />
                              ) : null}

                              {item.iconName.icon == 'MaterialIcons' ? (
                                <MaterialIcons
                                  name={item.iconName.name}
                                  size={item.iconName.size}
                                  color="#f1CF26"
                                />
                              ) : null}
                              {item.iconName.icon == 'AntDesign' ? (
                                <AntDesign
                                  name={item.iconName.name}
                                  size={item.iconName.size}
                                  color="#f1CF26"
                                />
                              ) : null}
                              {item.iconName.icon == 'Feather' ? (
                                <Feather
                                  name={item.iconName.name}
                                  size={item.iconName.size}
                                  color="#f1CF26"
                                />
                              ) : null}
                              {item.iconName.icon == 'FontAwesome6' ? (
                                <FontAwesome6
                                  name={item.iconName.name}
                                  size={item.iconName.size}
                                  color="#f1CF26"
                                />
                              ) : null}
                              {item.iconName.icon == 'Octicons' ? (
                                <Octicons
                                  name={item.iconName.name}
                                  size={item.iconName.size}
                                  color="#f1CF26"
                                />
                              ) : null}
                              {item.iconName.icon == 'Ionicons' ? (
                                <Ionicons
                                  name={item.iconName.name}
                                  size={item.iconName.size}
                                  color="#f1CF26"
                                />
                              ) : null} */}

                              <UI.Text ml={1} style={style.menuItemText}>
                                {item.title}
                              </UI.Text>
                            </UI.Flex>
                          </TouchableOpacity>
                        ))}
                    </UI.Div>
                  )}
                </UI.Div>
              ))}
              {/* <TouchableOpacity activeOpacity={0.8} onPress={() => {
                                Linking.openURL(`https://www.rebininfotech.com/products/garments-mantra`)
                            }} >
                                <UI.Flex middle style={style.menuItem}>
                                    <AntDesign name="infocirlceo" size={18} color="#f1CF26" />
                                    <UI.Text ml={10} style={style.menuItemText}>Support</UI.Text>
                                </UI.Flex>
                            </TouchableOpacity> */}
              <TouchableOpacity
                style={{
                  padding: 12,
                  paddingLeft: 0,
                  borderRadius: 5,
                  display: 'flex',
                  flexDirection: 'row',
                  // marginTop: ,
                  borderBottomColor: '#c8c4fc',
                  borderBottomWidth: 1,
                }}
                activeOpacity={0.8}
                onPress={() => this.handelShareApp()}>
                <UI.Flex middle>
                  <AntDesign name="sharealt" size={18} color="#f1CF26" />
                  <UI.Text bold style={style.menuItemText}>
                    Share App
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  Alert.alert(
                    '',
                    'Are you sure you want to logout?',
                    [
                      {
                        text: 'Yes',
                        onPress: async () => {
                          await this.clearUCRD();
                          await disPatch(loginStatus(false));
                          await disPatch(addCartData(null));
                          await disPatch(addRemarks(null));
                          await disPatch(addPartyName(null));
                          this.props.navigation.navigate('Login');
                        },
                      },
                      {
                        text: 'No',
                      },
                    ],
                    {cancelable: false},
                  );
                }}
                style={{marginTop: 6}}>
                <UI.Flex
                  middle
                  style={[style.menuItem, {borderBottomWidth: 0}]}>
                  <AntDesign name="logout" size={18} color="#f1CF26" />
                  <UI.Text bold style={style.menuItemText}>
                    Logout
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
            </UI.Div>
          </UI.Div>
        </ScrollView>
      </UI.Div>
    );
  }
}

const style = StyleSheet.create({
  menuItem: {
    padding: 12,
    paddingLeft: 0,
    borderRadius: 5,
    display: 'flex',
    flexDirection: 'row',
    // marginLeft: -5,/
    borderBottomColor: '#c8c4fc',
    borderBottomWidth: 1,
  },
  menuHeaderText: {
    color: '#5a5a5a',
    fontWeight: 'bold',
    fontSize: 15,
    // marginLeft: 20,
  },
  menuItemText: {
    color: '#5a5a5a',
    // fontWeight: 'bold',
    fontSize: 15,
    marginLeft: 10,
  },
});

//  desgin = 'A'
// [
//   desgin:'a',
//   sizeDesgin:[
//     {size:22 , qty:'10' ,p:10, dis:0},
//     {size:18 , qty:'10' ,p:10, dis:0},
//     {size:18 , qty:'10' ,p:10, dis:0},
//     {size:22 , qty:'10' ,p:10, dis:0},
//     {size:22 , qty:'10' ,p:10, dis:0},
//     {size:22 , qty:'10' ,p:10, dis:0},
//   ]
// ]
