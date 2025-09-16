import React, {useContext, useEffect, useRef, useState} from 'react';
import _LayoutScanner from '../components/_layoutScanner';

import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import Tools from '../components/UI/Tools';
import GlobalContext from '../context/GlobalContext';
import {Date as DateUtility, General as Utility} from '../utility/Utility';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import AutoCompleate from '../components/UI/AutoCompleate';
import {fonts, colors} from '../components/Design';
import _Packing from '../../BAL/_Packing';

import {TabView, SceneMap, TabBar} from 'react-native-tab-view';
import PackingScan from './PackingScan';
import PendingOrderDetails from './PendingOrderDetails';
import {useDispatch, useSelector} from 'react-redux';
import {addAllPendingDesign} from '../redux/reducerSlice/PackingSlice';

let RESPONSE_ID = 0;

const routes = [
  {key: 'first', title: 'Pending Order Details'},
  {key: 'second', title: 'Scan'},
];

const PackingDetails = props => {
  // const renderScene = SceneMap({
  //   first: PendingOrderDetails,
  //   second: PackingScan,
  // });

  const dispatch = useDispatch();
  const {partyDetails, allPacking} = useSelector(state => state.packing);

  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);
  const globalContext = useContext(GlobalContext);
  const toolsRef = useRef();
  const action = useRef(new _Packing()).current;

  const [cartCount, setCartCount] = useState(0);
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [expDate, setExpDate] = useState(DateUtility.getTodayString());
  const [btnLoading, setBtnLoading] = useState(false);
  const [isCustomer, setIsCustomer] = useState(false);
  const [partyName, setPartyName] = useState('');
  const [partyID, setPartyID] = useState(null);
  const [mobileNo, setMobileNo] = useState(null);
  const [pendingOrders, setPendingOrders] = useState([]);
  const [pendingDetailsLoading, setPendingDetailsLoading] = useState(false);
  const [isPartyListVisible, setIsPartyListVisible] = useState(false);

  const [showDropDownList, setShowDropDownList] = useState(false);

  const [view, setView] = useState('Party View');

  const renderScene = ({route}) => {
    switch (route.key) {
      case 'first':
        return (
          <PendingOrderDetails
            scan={props?.route?.params?.scan}
            pendingOrders={pendingOrders}
            pendingDetailsLoading={pendingDetailsLoading}
          />
        );
      case 'second':
        return <PackingScan />;
      default:
        return null;
    }
  };

  useEffect(() => {
    const focused = props.navigation.addListener('focus', async () => {
      let count = globalContext.getCartCount();
      setPartyName('');
      setPartyID('');
      setMobileNo('');

      const response = globalContext.getSelectedCatalogueList();

      let totalPrice = 0.0;

      if (response.length > 0) {
        totalPrice = Utility.updateAmount(response);
      }
      const CRD = await globalContext.getUCRD();
      if (CRD.ISCUSTOMER == true) {
        setCartCount(count);
        setIsCustomer(true);
      } else {
        setCartCount(count);
      }
    });

    const blur = props.navigation.addListener('blur', () => {
      setCartCount(0);
    });

    return () => {
      focused();
      blur();
    };
  }, [partyDetails]);

  useEffect(() => {
    // if (!props?.route?.params?.scan) {
    getPendingPackingDetails();
    // }
    setTimeout(() => {
      if (props?.route?.params?.scan) {
        setIndex(1);
      }
    }, 500);
  }, [props]);

  const getPendingPackingDetails = async () => {
    setPendingDetailsLoading(true);
    const data = {
      partyId: partyDetails?.partyId,
      view: partyDetails?.view,
    };
    const response = await action.getPendingOrders(data);
    setPendingDetailsLoading(false);
    if (response) {
      setPendingOrders(response?.result);
      dispatch(addAllPendingDesign(response?.result));
    } else {
      setPendingOrders([]);
    }
  };

  return (
    <_LayoutScanner title="Packing Details" goBack={props.navigation.goBack}>
      <UI.Div p={0} style={{flex: 1}}>
        <TabView
          navigationState={{index, routes}}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{width: layout.width}}
          renderTabBar={props => (
            <TabBar {...props} style={{backgroundColor: '#067c99'}} />
          )}
        />
      </UI.Div>
    </_LayoutScanner>
  );
};

const style = StyleSheet.create({
  container: {
    elevation: 2,
  },
  btnAddNew: {
    backgroundColor: '#1180df',
    paddingLeft: 5,
    paddingRight: 5,
    width: 90,
    height: 25,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    position: 'relative',
    zIndex: 99,
  },
  partyLoading: {
    position: 'absolute',
    left: 32,
    top: 25,
    zIndex: 9,
  },
  autoCompleate: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 0,
    marginBottom: 0,
    maxHeight: 200,
    elevation: 3,
  },
});
export default PackingDetails;
