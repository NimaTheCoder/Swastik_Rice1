import React, {useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  ImageBackground,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {Container, Div, Flex, Text} from '../components/UI/UI';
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
const PendingOrderDetails = ({pendingDetailsLoading, pendingOrders, scan}) => {
  console.log('pendingOrders', pendingOrders);
  const [columns, setColumns] = useState([
    'color',
    'size',
    'orderQuantity',
    'dispatchQuantity',
    'pendingQuantity',
  ]);

  const [columns2, setColumns2] = useState([
    'Color',
    'Size',
    'D. Qty',
    'O. Qty',
    'P. Qty',
  ]);

  // TypeError: Cannot convert undefined value to object
  const renderRow = ({item}) => {
    if (!item) {
      console.error('Item is undefined');
      return null;
    }

    return (
      <View style={styles.row}>
        {columns.map((col, index) => (
          <Text key={index} style={styles.cellx}>
            {item[col] !== undefined ? item[col] : 'N/A'}
          </Text>
        ))}
      </View>
    );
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

            {pendingOrders?.map((el, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: '#fff',
                  borderColor: colors.tute,
                  borderWidth: 1,
                  padding: 12,
                  borderRadius: 6,
                  marginVertical: 10,
                }}>
                <Flex column>
                  <Div width="100%">
                    <Text size={13} font={fonts.mm} color="#444">
                      <Text bold>Party Name:</Text> {el.partyName}
                    </Text>
                    <Text mt={2} size={13} font={fonts.mm} color="#444">
                      <Text bold>Order No:</Text> {el?.salesOrderno}
                    </Text>
                    <Text mt={2} size={13} font={fonts.mm} color="#444">
                      <Text bold>Design No:</Text> {el.designno}
                    </Text>

                    <Text mt={2} size={13} font={fonts.mm} color="#444">
                      <Text bold>Date: </Text>
                      {DateUtility.YYMMtoDDMM(
                        DateUtility.ConverDate(el.orderDate),
                      )}
                    </Text>
                  </Div>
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
                          data={el?.sizeandQtities}
                          renderItem={({item}) => (
                            <View style={styles.row}>
                              <Text style={styles.colorCell}>{item.color}</Text>
                              <Text style={styles.cell}>{item.size}</Text>
                              <Text style={styles.cell}>
                                {item.dispatchQuantity}
                              </Text>
                              <Text style={styles.cell}>
                                {item.orderQuantity}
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
