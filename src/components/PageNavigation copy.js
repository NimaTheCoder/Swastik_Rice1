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
} from 'react-native';
import {createDrawerNavigator} from '@react-navigation/drawer';
// Feather
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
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
      //  initialRouteName="Home"
      drawerContent={props => <Nav {...props} disPatch={disPatch} />}>
      <Drawer.Screen name="Dashboard" component={Dashboard} />

      <Drawer.Screen name="Catalogue" component={Catalogue} />
      <Drawer.Screen name="CatalogueDetails" component={CatalogueDetails} />
      <Drawer.Screen name="Cart" component={Cart} />
      <Drawer.Screen name="allDesign" component={AllDesign} />

      {/* ALlOrders */}
      <Drawer.Screen name="PartyDetails" component={PartyDetails} />
      <Drawer.Screen name="OrderPlaced" component={OrderPlaced} />
      <Drawer.Screen name="FilterCatalogue" component={FilterCatalogue} />
      <Drawer.Screen name="ShareCatalogue" component={ShareCatalogue} />
      <Drawer.Screen name="About" component={About} />
      <Drawer.Screen name="PDFCatalogue" component={PDFCatalogue} />
      <Drawer.Screen name="DispatchChallans" component={DispatchChallans} />
      <Drawer.Screen name="MyOrder" component={MyOrder} />
      <Drawer.Screen name="MyOrderDetails" component={MyOrderDetails} />
      <Drawer.Screen name="OrderDetailsViewer" component={OrderDetailsViewer} />
      <Drawer.Screen name="CreateNewOrder" component={CreateNewOrder} />
      <Drawer.Screen name="Scan" component={Scan} />
      <Drawer.Screen name="ScanUsingDesignNo" component={ScanUsingDesignNo} />
      <Drawer.Screen name="ProductDetails" component={ProductDetails} />
      <Drawer.Screen name="CartsAllProducts" component={CartsAllProducts} />
      <Drawer.Screen name="CartPage" component={CartPage} />
      <Drawer.Screen name="ScanForEdit" component={ScanForEditOrder} />
      <Drawer.Screen
        name="ScanForEditDesignNo"
        component={ScanForeditOrderDesignNO}
      />
      <Drawer.Screen name="Report" component={Report} />
      <Drawer.Screen name="Packing" component={Packing} />
      <Drawer.Screen name="PackingPlaced" component={PackingPlaced} />
      <Drawer.Screen
        name="PackingOrderDetails"
        component={PackingOrderDetails}
      />
    </Drawer.Navigator>
  );
};
class Nav extends Global {
  constructor(props) {
    super(props);
    this.state = {
      NAME: '',
      PHONE: '',
      ISCUSTOMER: false,
    };
  }
  componentDidMount() {
    this.userDetails();
  }
  userDetails = async () => {
    const result = await this.getUCRD();
    this.setState({
      NAME: result.NAME == null ? '?' : result.NAME,
      PHONE: result.PHONE,
      ISCUSTOMER: result.ISCUSTOMER,
    });
  };
  render() {
    const {disPatch} = this.props;

    return (
      <UI.Div width={250}>
        <ScrollView>
          <UI.Div pl={20} pr={20} pb={20} pt={0}>
            <UI.Flex
              mt={Platform.OS == 'ios' ? 50 : 20}
              // ml="auto"
              // mr="auto"
              center
              middle
              width={80}
              height={80}
              bg={colors.violet}
              o={100}>
              <UI.Text color="#fff" size={50} bold upper>
                {this.state.NAME.substr(0, 1)}
              </UI.Text>
            </UI.Flex>
            <UI.Text mt={20} color={colors.violet} size={16} font={fonts.mb}>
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

            <UI.Div width={240} ml={10} mt={20}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  this.props.navigation.navigate('Catalogue');
                }}>
                <UI.Flex middle style={style.menuItem}>
                  <MaterialCommunityIcons
                    name="salesforce"
                    size={22}
                    color="#3698eb"
                  />
                  <UI.Text ml={10} style={style.menuItemText}>
                    Sales Catalogue
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  this.props.navigation.navigate('CreateNewOrder', {id: true});
                }}>
                <UI.Flex middle style={style.menuItem}>
                  <MaterialIcons
                    name="new-releases"
                    size={22}
                    color="#3698eb"
                  />
                  <UI.Text ml={10} style={style.menuItemText}>
                    Create New Order
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  this.props.navigation.navigate('allDesign');
                }}>
                <UI.Flex middle style={style.menuItem}>
                  <Ionicons name="shirt-outline" size={22} color="#3698eb" />
                  <UI.Text ml={10} style={style.menuItemText}>
                    All Designs
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  this.props.navigation.navigate('Report');
                }}>
                <UI.Flex middle style={style.menuItem}>
                  <Octicons name="report" size={22} color="#3698eb" />
                  <UI.Text ml={10} style={style.menuItemText}>
                    {/* Activity */}
                    Activity Report
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
              {this.state.ISCUSTOMER == false ? (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    this.props.navigation.navigate('ShareCatalogue');
                  }}>
                  <UI.Flex middle style={style.menuItem}>
                    <AntDesign name="pdffile1" size={22} color="#3698eb" />
                    <UI.Text ml={10} style={style.menuItemText}>
                      PDF Catalogue
                    </UI.Text>
                  </UI.Flex>
                </TouchableOpacity>
              ) : null}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  this.props.navigation.navigate('DispatchChallans');
                }}>
                <UI.Flex middle style={style.menuItem}>
                  <Feather name="clipboard" size={22} color="#3698eb" />
                  <UI.Text ml={10} style={style.menuItemText}>
                    Dispatch Challans
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  this.props.navigation.navigate('MyOrder');
                }}>
                <UI.Flex middle style={style.menuItem}>
                  <FontAwesome6
                    name="boxes-stacked"
                    size={22}
                    color="#3698eb"
                  />
                  <UI.Text ml={10} style={style.menuItemText}>
                    My Orders
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  this.props.navigation.navigate('Packing');
                }}>
                <UI.Flex middle style={style.menuItem}>
                  <Feather name="package" size={22} color="#3698eb" />
                  <UI.Text ml={10} style={style.menuItemText}>
                    Packing
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  this.props.navigation.navigate('PackingOrderDetails');
                }}>
                <UI.Flex middle style={style.menuItem}>
                  <Feather name="package" size={22} color="#3698eb" />
                  <UI.Text ml={10} style={style.menuItemText}>
                    Packing Details
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  this.props.navigation.navigate('About');
                }}>
                <UI.Flex middle style={style.menuItem}>
                  <AntDesign name="infocirlceo" size={18} color="#3698eb" />
                  <UI.Text ml={10} style={style.menuItemText}>
                    About Garments Mantra
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
              {/* <TouchableOpacity activeOpacity={0.8} onPress={() => {
                                Linking.openURL(`https://www.rebininfotech.com/products/garments-mantra`)
                            }} >
                                <UI.Flex middle style={style.menuItem}>
                                    <AntDesign name="infocirlceo" size={18} color="#3698eb" />
                                    <UI.Text ml={10} style={style.menuItemText}>Feedback</UI.Text>
                                </UI.Flex>
                            </TouchableOpacity> */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  Linking.openURL(`https://www.garmentsmantra.com/`);
                }}>
                <UI.Flex middle style={style.menuItem}>
                  <AntDesign name="filetext1" size={22} color="#3698eb" />
                  <UI.Text ml={10} style={style.menuItemText}>
                    Terms of Use
                  </UI.Text>
                </UI.Flex>
              </TouchableOpacity>
              {/* <TouchableOpacity activeOpacity={0.8} onPress={() => {
                                Linking.openURL(`https://www.rebininfotech.com/products/garments-mantra`)
                            }} >
                                <UI.Flex middle style={style.menuItem}>
                                    <AntDesign name="infocirlceo" size={18} color="#3698eb" />
                                    <UI.Text ml={10} style={style.menuItemText}>Support</UI.Text>
                                </UI.Flex>
                            </TouchableOpacity> */}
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
                style={style.logOut}>
                <UI.Flex
                  middle
                  style={[style.menuItem, {borderBottomWidth: 0}]}>
                  <AntDesign name="logout" size={18} color="#3698eb" />
                  <Text style={style.menuItemText}>Logout</Text>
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
    marginLeft: -5,
    borderBottomColor: '#c8c4fc',
    borderBottomWidth: 1,
  },
  menuItemText: {
    color: '#5a5a5a',
    fontSize: 14,
    marginLeft: 20,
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
