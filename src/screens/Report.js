import React, {useContext, useEffect, useRef, useState} from 'react';
import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import Tools from '../components/UI/Tools';
import GlobalContext from '../context/GlobalContext';
import {Date as DateUtility, General as Utility} from '../utility/Utility';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import _activityReport from '../../BAL/_activityReport';

const Report = props => {
  const toolsRef = useRef();
  const [cartCount, setCartCount] = useState(0);
  const globalContext = useContext(GlobalContext);
  const action = useRef(new _activityReport()).current;
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [rowData, setRowData] = useState([]);

  useEffect(() => {
    const focused = props.navigation.addListener('focus', async () => {
      getData();

      let count = globalContext.getCartCount();
      const response = globalContext.getSelectedCatalogueList();
      let totalPrice = 0.0;
      if (response.length > 0) {
        totalPrice = Utility.updateAmount(response);
      }
      const CRD = await globalContext.getUCRD();
      if (CRD.ISCUSTOMER == true) {
        setCartCount(count);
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
  }, []);

  const getData = async () => {
    setLoading(true);
    const res = await action.getActivityReport();
    setLoading(false);
    if (res.result?.length > 0) {
      setRowData(res.result);
    } else {
      setRowData([]);
    }
  };

  const onRefresh = () => {
    getData();
  };

  console.log('rowData', rowData);

  return (
    <_Layout
      tools={<Tools ref={toolsRef} />}
      title="Activity Report"
      {...props}
      cartCount={cartCount}>
      {loading ? (
        <View
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            width: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.1)',
            zIndex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ActivityIndicator size="large" color={'blue'} />
        </View>
      ) : null}
      <UI.Div width="100%" ml="auto" mr="auto">
        {/* <UI.Button text="export" width="30%" ml={'auto'} mb={20} /> */}
        {/* {loading ? (
         */}

        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          style={{width: '100%', padding: 10}}>
          <View style={styles.table}>
            <View style={styles.row}>
              {[
                'Description',
                'Today',
                'Yesterday',
                'This Wk',
                'Last Wk',
                'MTD',
                'Last Mon',
              ].map((header, index) => (
                <View
                  key={index}
                  style={[
                    styles.cell,
                    header === 'Description' && styles.descriptionCell,
                  ]}>
                  <UI.Text style={styles.headerText}>{header}</UI.Text>
                </View>
              ))}
            </View>
            {rowData?.length == 0 ? (
              <UI.Text
                color={'#000'}
                style={{width: '100%'}}
                mb={10}
                mt={10}
                size={20}
                // mr="auto"
                ml="auto">
                No Data Found
              </UI.Text>
            ) : (
              <FlatList
                data={rowData}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item}) => (
                  <View style={styles.row}>
                    <View style={[styles.cell, styles.descriptionCell]}>
                      <UI.Text style={styles.tableText} color={'#000'}>
                        {item.stepName}
                      </UI.Text>
                    </View>
                    <View style={styles.cell}>
                      <UI.Text color={'#000'}>{item.todayqty}</UI.Text>
                    </View>
                    <View style={styles.cell}>
                      <UI.Text color={'#000'}>{item.yesterdayqty}</UI.Text>
                    </View>
                    <View style={styles.cell}>
                      <UI.Text color={'#000'}>{item.weeklyqty}</UI.Text>
                    </View>
                    <View style={styles.cell}>
                      <UI.Text color={'#000'}>{item.lastWeekQty}</UI.Text>
                    </View>
                    <View style={styles.cell}>
                      <UI.Text color={'#000'}>{item.monthlyqty}</UI.Text>
                    </View>
                    <View style={styles.cell}>
                      <UI.Text color={'#000'}>{item.lastmonthqty}</UI.Text>
                    </View>
                  </View>
                )}
              />
            )}
          </View>
        </ScrollView>
      </UI.Div>
    </_Layout>
  );
};

export default Report;
const styles = StyleSheet.create({
  table: {
    flexDirection: 'column',
    borderWidth: 1,
    // borderRightWidth: 1,
    // borderLeftWidth: 1,
    borderColor: 'gray',
  },
  row: {flexDirection: 'row'},
  cell: {
    paddingHorizontal: 10,
    borderRightWidth: 1,
    borderBottomWidth: 1,

    borderBottomColor: 'gray',
    borderRightColor: 'gray',
    width: 100,
    paddingVertical: 10,
  },
  descriptionCell: {width: 200}, // Se
  headerText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#000',
    marginBottom: 6,
  },
  tableText: {
    fontSize: 14,
    color: '#000',
    textTransform: 'capitalize',
  },
});
