import {View, Text, Image} from 'react-native';
import React from 'react';
import _Layout from '../components/_Layout';
import Tools from '../components/UI/Tools';
import {useState, useRef} from 'react';
import {useContext} from 'react';
import GlobalContext from '../context/GlobalContext';
import {useEffect} from 'react';
import {useIsFocused} from '@react-navigation/native';

const Dashboard = props => {
  const {navigation} = props;

  const toolsRef = useRef();
  const [cartCount, setCartCount] = useState(0);
  const [userData, setuserData] = useState();
  const globalContext = useContext(GlobalContext);
  const isFocused = useIsFocused();

  useEffect(() => {
    const fetchData = async () => {
      const CRD = await globalContext.getUCRD();
      let count = globalContext.getCartCount();
      setuserData(CRD);
      setCartCount(count);
    };

    if (isFocused) {
      fetchData();
    }
  }, [isFocused]);

  return (
    <_Layout
      tools={<Tools ref={toolsRef} />}
      title="Dashboard"
      cartCount={cartCount}
      {...props}>
      <View style={{justifyContent: 'center', alignItems: 'center', flex: 1}}>
        {userData?.Companylogo ? (
          <Image
            source={{
              uri: `${userData.Companylogo}`,
            }}
            style={{width: 360, height: 250}}
          />
        ) : (
          <Image
            source={require('../assets/logo.png')}
            style={{width: 360, height: 250}}
          />
        )}
      </View>
    </_Layout>
  );
};

export default Dashboard;
