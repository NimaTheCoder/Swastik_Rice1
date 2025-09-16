import React, {useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  Animated,
  FlatList,
  ImageBackground,
  InteractionManager,
  LayoutAnimation,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';

import {Container, Div, Flex, Text, InputBlue} from '../components/UI/UI';
import QRCodeScanner from 'react-native-qrcode-scanner';
import Toast from 'react-native-simple-toast';
import uuid from 'react-native-uuid';
import _LayoutScanner from '../components/_layoutScanner';
import {useNavigation} from '@react-navigation/native';
import {colors, fonts} from '../components/Design';
import {Date as DateUtility} from '../utility/Utility';
import {useSelector} from 'react-redux';
import {withSequence} from 'react-native-reanimated';
import {asCalendarConsumer} from 'react-native-calendars';
import moment from 'moment';
import {TextInput} from 'react-native-gesture-handler';
const PendingOrderDetails = ({pendingDetailsLoading, pendingOrders, scan}) => {
  const translateY = useRef(new Animated.Value(500)).current;
  const [columns, setColumns] = useState([
    'color',
    'size',
    'orderQuantity',
    'dispatchQuantity',
    'pendingQuantity',
  ]);

  const [show, setShow] = useState(0);
  const [columns2, setColumns2] = useState([
    'Color',
    'Size',
    'O. Qty',
    'D. Qty',
    'P. Qty',
  ]);
  const [groupedData, setGroupedData] = useState([]);

  console.log('pendingOrders', pendingOrders);

  useEffect(() => {
    formatData(pendingOrders);
  }, [pendingOrders]);

  const formatData = pendingOrders => {
    const grouped = pendingOrders.reduce((acc, item) => {
      const {partyID, partyName, ...rest} = item;

      let group = acc.find(group => group.partyID === partyID);

      if (!group) {
        group = {partyName, partyID, data: []};
        acc.push(group);
      }

      group.data.push({...rest, partyID, partyName});

      return acc;
    }, []);
    setGroupedData(grouped);
  };

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 650,
      useNativeDriver: true,
    }).start();
  }, []);

  const showProduct = index => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    setShow(prev => {
      if (prev === index) {
        return -1;
      } else {
        return index;
      }
    });
  };

  // Dynamic filter for designno
  const filterDesignNo = (jsonData, query) => {
    return jsonData
      .map(outerItem =>
        outerItem.data
          ? outerItem.data.filter(item =>
              item.designno.toLowerCase().includes(query.toLowerCase()),
            )
          : [],
      )
      .flat(); // Flatten the result
  };

  // Example usage

  const searchOrder = value => {
    if (value.length > 1) {
      const filteredData = groupedData
        .map(group => {
          const filteredItems = group.data.filter(item =>
            item.designno.toLowerCase().includes(value.toLowerCase()),
          );
          return {...group, data: filteredItems}; // Retain group structure
        })
        .filter(group => group.data.length > 0); // Remove groups with no matching items

      setGroupedData(filteredData);
    } else {
      formatData(pendingOrders); // Reset groupedData to original structure
    }
  };
  return (
    <View style={styles.scrollViewStyle}>
      {pendingDetailsLoading ? (
        <View
          style={{
            flex: 1,
            position: 'absolute',
            left: 0,
            height: '100%',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.1)',
          }}>
          <ActivityIndicator size="large" color="#099fc4" />
        </View>
      ) : (
        <Div width="95%" ml="auto" mr="auto" pt={10}>
          <ScrollView>
            {pendingOrders?.length == 0 ? (
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: 500,
                }}>
                <Text bold color="#6b7280">
                  Data Not Found
                </Text>
              </View>
            ) : null}

            {pendingOrders.length !== 0 ? (
              <View>
                <Div mb={10} mt={10} width="90%" ml="auto" mr="auto">
                  <InputBlue
                    style={{width: '100%', padding: 6}}
                    placeholder="Search Order"
                    onChangeText={value => {
                      searchOrder(value);
                    }}
                  />
                </Div>
              </View>
            ) : null}

            {groupedData.map((el, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: '#fff',
                  padding: 10,
                  borderRadius: 12,
                  margin: 5,
                  elevation: 1,
                  width: '100%',
                }}>
                <TouchableOpacity
                  activeOpacity={0.6}
                  onPress={() => {
                    showProduct(index);
                  }}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 6,
                  }}>
                  <Text
                    style={{textTransform: 'capitalize'}}
                    bold
                    size={14}
                    color="#6b7280">
                    {el.partyName}
                  </Text>

                  <Flex middle>
                    {show === index ? (
                      <Entypo name="chevron-up" color={colors.grey} size={20} />
                    ) : (
                      <Entypo
                        name="chevron-down"
                        color={colors.grey}
                        size={20}
                      />
                    )}
                  </Flex>
                </TouchableOpacity>

                {show === index && (
                  <Div mt={10}>
                    {el.data?.map((item, ind) => (
                      <Flex
                        column
                        ml={10}
                        mr={10}
                        mb={20}
                        key={ind}
                        style={{
                          backgroundColor: '#fff',
                          padding: 10,
                          borderWidth: 1,
                          borderColor: '#cbd5e1',
                          borderRadius: 6,
                        }}>
                        <Flex spaceb middle>
                          <Text size={14} bold color="#000">
                            Design No:{' '}
                            <Text bold size={12} color="#6b7280">
                              {item.designno}
                            </Text>{' '}
                          </Text>
                          <Text bold size={12} color="#6b7280">
                            {moment(item?.orderDate).format('DD/MM/YY')}
                          </Text>
                        </Flex>
                        <Flex spaceb middle>
                          <Text size={14} bold color="#000">
                            Sales Order No:{' '}
                            <Text bold size={12} color="#6b7280">
                              {item.salesOrderno}
                            </Text>{' '}
                          </Text>
                        </Flex>
                        <Div mt={10}>
                          <ScrollView horizontal>
                            <View width={'100%'}>
                              <View style={[styles.row, styles.headerRow]}>
                                {columns2.map(size => (
                                  <Text
                                    key={size}
                                    style={
                                      size === 'Color'
                                        ? styles.colorHeaderText
                                        : styles.headerText
                                    }>
                                    {size}
                                  </Text>
                                ))}
                              </View>

                              <FlatList
                                data={item?.sizeandQtities}
                                renderItem={({item}) => (
                                  <View style={styles.row}>
                                    <Text style={styles.colorCell}>
                                      {item.color == null ? 'MIX' : item.color}
                                    </Text>
                                    <Text style={styles.cell}>{item.size}</Text>
                                    <Text style={styles.cell}>
                                      {item.orderQuantity}
                                    </Text>
                                    <Text style={styles.cell}>
                                      {item.dispatchQuantity}
                                    </Text>

                                    <Text style={styles.cell}>
                                      {item.pendingQuantity}
                                    </Text>
                                    {/* {columns.map((col, index) => (
                                <Text
                                  key={index}
                                  style={
                                    col === 'color'
                                      ? styles.colorCell
                                      : styles.cell
                                  }>
                                  {item[col] !== undefined ? item[col] : 'N/A'}
                                </Text>
                              ))} */}
                                  </View>
                                )}
                                keyExtractor={(item, index) => index.toString()}
                              />
                            </View>
                          </ScrollView>
                        </Div>
                      </Flex>
                    ))}
                  </Div>
                )}
              </View>
            ))}
          </ScrollView>
        </Div>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  scrollViewStyle: {
    flex: 1,
    // justifyContent: 'center',
    // backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  headerRow: {
    backgroundColor: '#e9ecef',
  },
  cell: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    textAlign: 'center',
    width: 60, // Default column width
  },
  colorCell: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    textAlign: 'center',
    width: 120, // Wider width for the color column
  },
  input: {
    color: '#000',
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 5,
    textAlign: 'center',
    width: 120, // Matches column width
  },
  headerText: {
    fontWeight: 'bold',
    backgroundColor: '#e9ecef',
    textAlign: 'center',
    padding: 5,
    width: 60,
  },
  colorHeaderText: {
    fontWeight: 'bold',
    backgroundColor: '#e9ecef',
    width: 120, // Wider width for the header of the color column
    textAlign: 'center',
    padding: 5,
  },
});

export default PendingOrderDetails;
