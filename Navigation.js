import React, {useEffect, useContext, useRef} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import Welcome from './src/screens/Welcome';

import Login from './src/screens/Login';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {loginStatus} from './src/redux/reducerSlice/SampleSlice';
import GlobalContext from './src/context/GlobalContext';
import {useState} from 'react';
import {PageNavigation} from './src/components/PageNavigation';
import ChooseDesignForPacking from './src/screens/ChooseDesignForPacking';
import PackingHome from './src/screens/PackingHome';
import AllOrderPacking from './src/screens/AllOrderPacking';
import ViewOrders from './src/components/Cart/ViewOrders';
import CartPage from './src/components/Cart/CartPage';
import FallbackScreen from './src/screens/FallbackScreen';
import Dashboard from './src/screens/Dashboard';
import Catalogue from './src/screens/Catalogue';
import CatalogueDetails from './src/screens/CatalogueDetails';
import PartyDetails from './src/screens/PartyDetails';
import OrderPlaced from './src/screens/OrderPlaced';
import FilterCatalogue from './src/screens/FilterCatalogue';
import ShareCatalogue from './src/screens/ShareCatalogue';
import PDFCatalogue from './src/screens/PDFCatalogue';
import DispatchChallans from './src/screens/DispatchChallans';
import MyOrder from './src/screens/MyOrder';
import MyOrderDetails from './src/screens/MyOrderDetails';
import OrderDetailsViewer from './src/screens/OrderDetailsViewer';
import CreateNewOrder from './src/screens/CreateNewOrder';
import Scan from './src/screens/Scan';
import ScanUsingDesignNo from './src/screens/ScanUsingDesignNo';
import ProductDetails from './src/screens/productDetails';
import CartsAllProducts from './src/screens/CartsAllProducts';
import ScanForEditOrder from './src/screens/ScanForEditOrder';
import ScanForeditOrderDesignNO from './src/screens/ScanForeditOrderDesignNO';
import Report from './src/screens/Report';
import PendingReceiveJobWorkers from './src/screens/PendingReceiveJobWorkers';
import PendingGoodsFactoryNextProcess from './src/screens/PendingGoodsFactoryNextProcess';
import Packing from './src/screens/Packing';
import PackingPlaced from './src/screens/PackingPlaced';
import PackingOrderDetails from './src/screens/PackingOrderDetails';
import Cart from './src/screens/Cart';
import AllDesign from './src/screens/ALlOrders';
import About from './src/screens/About';
import SplashScreen from './src/screens/SplashScreen';

const Stack = createStackNavigator();

const Navigation = () => {
  const globalContext = useContext(GlobalContext);
  const disPatch = useDispatch();
  const {login, fTimeU} = useSelector(state => state.count);
  const [showWellCome, setShowWelcome] = useState(true);

  const getUset = async () => {
    let response = await AsyncStorage.getItem('UCRD');
    const result = JSON.parse(response);

    if (result !== null) {
      console.log('call');
      disPatch(loginStatus(true));
    } else {
      disPatch(loginStatus(false));
    }
  };

  const getWelcomePage = async () => {
    let resWelcome = await globalContext.getWelcome();
    if (resWelcome?.gone) {
      setShowWelcome(false);
    } else {
      setShowWelcome(true);
    }
  };
  useEffect(() => {
    getUset();
    getWelcomePage();
  }, []);

  return (
    <Stack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{headerShown: false}}>
      {/* {login == false && } */}
      {/* {showWellCome === true && <Stack.Screen name="Welcome" component={Welcome} />} */}
      {/* {fTimeU && } */}
      {/* {fTimeU == false && login && ( */}
      <>
        {/* <Stack.Screen name="SplashScreen" component={SplashScreen} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Welcome" component={Welcome} />
          <Stack.Screen name="Home" component={PageNavigation} />

          <Stack.Screen name="PackingHome" component={PackingHome} />
          <Stack.Screen
            name="ChooseDesignForPacking"
            component={ChooseDesignForPacking}
          />
          <Stack.Screen name="AllOrderPacking" component={AllOrderPacking} />
          <Stack.Screen name="ViewOrders" component={ViewOrders} />
          <Stack.Screen name="FallbackScreen" component={FallbackScreen} />
          <Stack.Screen name="Dashboard" component={Dashboard} />
          <Stack.Screen name="Catalogue" component={Catalogue} />
          <Stack.Screen name="CatalogueDetails" component={CatalogueDetails} />
          <Stack.Screen name="CartPage" component={CartPage} />
          <Stack.Screen name="Cart" component={Cart} />
          <Stack.Screen name="allDesign" component={AllDesign} />
          <Stack.Screen name="PartyDetails" component={PartyDetails} />
          <Stack.Screen name="OrderPlaced" component={OrderPlaced} />
          <Stack.Screen name="FilterCatalogue" component={FilterCatalogue} />
          <Stack.Screen name="ShareCatalogue" component={ShareCatalogue} />
          <Stack.Screen name="About" component={About} />
          <Stack.Screen name="PDFCatalogue" component={PDFCatalogue} />
          <Stack.Screen name="DispatchChallans" component={DispatchChallans} />
          <Stack.Screen name="MyOrder" component={MyOrder} />
          <Stack.Screen name="MyOrderDetails" component={MyOrderDetails} />
          <Stack.Screen
            name="OrderDetailsViewer"
            component={OrderDetailsViewer}
          />
          <Stack.Screen name="CreateNewOrder" component={CreateNewOrder} />
          <Stack.Screen name="Scan" component={Scan} />
          <Stack.Screen
            name="ScanUsingDesignNo"
            component={ScanUsingDesignNo}
          />
          <Stack.Screen name="ProductDetails" component={ProductDetails} />
          <Stack.Screen name="CartsAllProducts" component={CartsAllProducts} />
          <Stack.Screen name="ScanForEdit" component={ScanForEditOrder} />
          <Stack.Screen
            name="ScanForEditDesignNo"
            component={ScanForeditOrderDesignNO}
          />
          <Stack.Screen name="Report" component={Report} />
          <Stack.Screen
            name="PendingReceiveJobWorkers"
            component={PendingReceiveJobWorkers}
          />
          <Stack.Screen
            name="PendingGoodsFactoryNextProcess"
            component={PendingGoodsFactoryNextProcess}
          />
          <Stack.Screen name="Packing" component={Packing} />
          <Stack.Screen name="PackingPlaced" component={PackingPlaced} />
          <Stack.Screen
            name="PackingOrderDetails"
            component={PackingOrderDetails}
          /> */}
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Welcome" component={Welcome} />
        <Stack.Screen name="Home" component={PageNavigation} />

        {/* <Stack.Screen name="CartPage" component={CartPage} /> */}
      </>
      {/* )} */}
    </Stack.Navigator>
  );
};
{
  /*  */
}
export default Navigation;
