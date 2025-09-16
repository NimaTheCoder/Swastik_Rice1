import React, {
  cloneElement,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import _Layout from '../components/_Layout';
import Tools from '../components/UI/Tools';
import _LayoutScanner from '../components/_layoutScanner';
import Entypo from 'react-native-vector-icons/Entypo';
import GlobalContext from '../context/GlobalContext';
import {Date as DateUtility, General as Utility} from '../utility/Utility';
import {
  ActivityIndicator,
  Alert,
  Animated,
  FlatList,
  LayoutAnimation,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {ButtonViolet, Container, Div, Flex, Text} from '../components/UI/UI';
import {colors} from '../components/Design';
import {useDispatch, useSelector} from 'react-redux';
import {
  addAllPacking,
  removeALlPacking,
  removePacking,
} from '../redux/reducerSlice/PackingSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import _Packing from '../../BAL/_Packing';

const AllOrderPacking = props => {
  const translateY = useRef(new Animated.Value(500)).current;
  const dispatch = useDispatch();
  const {scanData} = props?.route?.params;

  const [tableData, setTableData] = useState([]);

  const {partyDetails, allPacking} = useSelector(state => state.packing);

  const [columns, setColumns] = useState([]);

  const [modalVisible, setModalVisible] = useState(true);

  const layout = useWindowDimensions();
  const globalContext = useContext(GlobalContext);
  const toolsRef = useRef();
  const [cartCount, setCartCount] = useState(0);
  const [show, setShow] = useState(allPacking?.length - 1);
  const [id, setId] = useState(null);
  const [designNo, setDesignNo] = useState(null);
  const [productID, setProductID] = useState(null);

  const [isEdit, setIsEdit] = useState(false);

  const [iseLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const focused = props.navigation.addListener('focus', async () => {
      //
    });

    const blur = props.navigation.addListener('blur', () => {
      //
    });

    return () => {
      focused();
      blur();
    };
  }, []);

  useEffect(() => {
    console.log('scanData', scanData);
    const existingProduct = allPacking
      .flatMap(carton => carton.Products)
      .find(product => product.productID == scanData?.productID);

    // setTableData(existingProduct?.tableData);
    //   setColumns(existingProduct?.columns);
    //   setModalVisible(true);

    if (existingProduct) {
      setModalVisible(false);
    } else {
      if (scanData?.openModal) {
        const colors = scanData.colors || [];
        const sizes = scanData.sizes?.map(size => size.trim()) || [];
        setColumns(sizes);

        const transformedData = colors.map(color => {
          const row = {color: color.trim()};
          sizes.forEach(size => {
            row[size] = '';
          });
          return row;
        });

        setProductID(Number(scanData?.productID));
        setDesignNo(scanData?.designNo);
        setId(scanData?.id);

        setTableData(transformedData);
        setModalVisible(true);
      } else {
        setModalVisible(false);
      }
    }
  }, [scanData]);

  const calculateTotals = () => {
    const totals = {};

    columns.forEach(size => {
      totals[size] = tableData.reduce(
        (sum, row) => sum + Number(row[size] || 0),
        0,
      );
    });

    return totals;
  };
  const renderTotalsRow = () => {
    const totals = calculateTotals();
    return (
      <View style={[styles.row, styles.headerRow]}>
        <Text style={[styles.cellx, styles.headerText]}>Total</Text>
        {columns.map(size => (
          <Text key={size} style={[styles.headerText, styles.cell]}>
            {totals[size]}
          </Text>
        ))}
      </View>
    );
  };
  // const handleInputChange = (value, rowIndex, key) => {
  //   const updatedData = [...tableData];
  //   updatedData[rowIndex][key] = value;
  //   setTableData(updatedData);
  // };
  const handleInputChange = (value, rowIndex, key) => {
    const updatedData = tableData.map((row, index) => {
      if (index === rowIndex) {
        const isFirstInput = Object.keys(row).every(
          k => k === 'color' || row[k] === '',
        );

        if (isFirstInput) {
          const updatedRow = {...row};
          Object.keys(updatedRow).forEach(k => {
            if (k !== 'color') updatedRow[k] = value;
          });
          return updatedRow;
        } else {
          return {...row, [key]: value};
        }
      }
      return row;
    });

    setTableData(updatedData);
  };
  const renderRow = ({item, index}) => (
    <View style={styles.row}>
      <Text style={styles.cellx}>{item.color}</Text>
      {columns.map(size => (
        <TextInput
          key={`${size}-${index}`}
          style={styles.input}
          keyboardType="numeric"
          value={item[size]?.toString() || ''}
          onChangeText={value => handleInputChange(value, index, size)}
        />
      ))}
    </View>
  );

  const transformDataForSave = () => {
    const transformedData = [];
    tableData.forEach(row => {
      const {color, ...sizes} = row; // Separate the color and sizes
      Object.entries(sizes).forEach(([size, quantity]) => {
        if (quantity) {
          // Include only if quantity is non-empty
          transformedData.push({
            size,
            quantity: Number(quantity), // Convert to a number if needed
            color,
          });
        }
      });
    });

    return transformedData;
  };

  const handleSave = add => {
    const transformedData = transformDataForSave();

    const value = {
      id: id,
      designNo: designNo,
      productID: productID,
      SizeandQties: transformedData,
      tableData,
      columns,
    };

    console.log('value', {
      carton: add,
      data: value,
    });

    dispatch(
      addAllPacking({
        carton: add,
        data: value,
      }),
    );

    setModalVisible(!modalVisible);
  };

  const handleCancel = () => {
    setIsEdit(false);
    setModalVisible(!modalVisible);
  };

  const backToScan = async () => {
    props.navigation.navigate('PackingDetails', {});
    // setUpdateState(true);
  };
  const handleDeleteDesign = designNo => {
    dispatch(removePacking(designNo));
  };

  const handleEdit = value => {
    console.log('value', value);
    const existingProduct = allPacking
      .flatMap(carton => carton.Products)
      .find(product => product.productID == value);

    if (existingProduct) {
      setIsEdit(true);
      setProductID(existingProduct?.productID);
      setDesignNo(existingProduct?.designNo);
      setId(existingProduct?.id);

      setTableData(existingProduct?.tableData);
      setColumns(existingProduct?.columns);

      setModalVisible(true);
    }
  };

  const handleCheckout = async () => {
    setIsLoading(true);
    const CRD = await globalContext.getUCRD();
    const newData = allPacking.map(carton => ({
      ...carton,
      Products: carton.Products.map(product => {
        const {columns, tableData, designNo, id, ...rest} = product;
        return rest;
      }),
    }));

    const values = {
      PackID: null,
      PartyID: partyDetails.partyId,
      UserID: CRD.USERID,
      Mode: partyDetails.view,
      Cartons: newData,
    };

    let req = await new _Packing().savePacking(values);
    console.log('req', req);
    setIsLoading(false);
    if (req) {
      dispatch(removeALlPacking());
      props.navigation.navigate('PackingPlaced');
    } else {
      Alert.alert('Error', 'Some error found');
    }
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

  useEffect(() => {
    if (allPacking) {
      setShow(allPacking.length - 1);
    }
  }, [allPacking]); // Runs whenever allPacking changes

  return (
    <_LayoutScanner title="All Orders Packing" goBack={props.navigation.goBack}>
      {iseLoading && (
        <View
          style={{
            flex: 1,
            position: 'absolute',
            left: 0,
            zIndex: 999,
            height: '100%',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.1)',
          }}>
          <ActivityIndicator size="large" color="#099fc4" />
        </View>
      )}
      <Div width="95%" height="75%" ml="auto" mr="auto">
        <Flex middle spaceb mt={10} mb={20}>
          <Div>
            <Text></Text>
          </Div>
          <TouchableOpacity
            style={{
              backgroundColor: colors.violet,
              paddingHorizontal: 20,
              paddingVertical: 10,
              borderRadius: 50,
              flexDirection: 'row',
              elevation: 4,
            }}
            onPress={() => {
              Alert.alert('Alert!', 'Are you sure you want to remove order?', [
                {
                  text: 'Cancel',
                  onPress: () => console.log('Cancel Pressed'),
                  style: 'cancel',
                },
                {
                  text: 'OK',
                  onPress: async () => {
                    dispatch(removeALlPacking());
                    props.navigation.navigate('Packing');
                  },
                },
              ]);
            }}>
            <Text
              mr={6}
              style={{fontSize: 15, color: '#fff', textAlign: 'center'}}>
              Remove order
            </Text>
            <MaterialCommunityIcons name="delete" color={'#fff'} size={20} />
          </TouchableOpacity>
        </Flex>

        <Div mt={10} style={{width: '100%', flex: 1}}>
          <ScrollView>
            {allPacking?.map((el, index) => (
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
                  onPress={() => {
                    showProduct(index);
                  }}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 6,
                    marginBottom: 10,
                  }}>
                  <Text>
                    <Text color="#000" bold>
                      Carton:{' '}
                    </Text>{' '}
                    {el.Carton}
                  </Text>
                  <Div>
                    {show === index ? (
                      <Entypo name="chevron-up" color={colors.grey} size={20} />
                    ) : (
                      <Entypo
                        name="chevron-down"
                        color={colors.grey}
                        size={20}
                      />
                    )}
                  </Div>
                </TouchableOpacity>

                {show === index && (
                  <Div>
                    {el?.Products.map((value, id) => (
                      <Flex
                        ml={10}
                        mr={10}
                        // middle
                        key={id}
                        style={{
                          // flexDirection: 'row',
                          // justifyContent: 'space-between',
                          backgroundColor: '#fff',
                          padding: 10,
                          borderWidth: 1,
                          borderColor: '#cbd5e1',
                          borderRadius: 6,
                          // elevation: 1,
                          marginTop: 10,
                        }}>
                        <View style={{width: '60%'}}>
                          <Text bold style={{color: '#000'}}>
                            {value?.designNo}
                          </Text>
                          <View style={{flexDirection: 'row'}}>
                            {value?.tableData?.map((item, ex) => (
                              <React.Fragment key={ex}>
                                <Text
                                  style={{
                                    color: '#000',
                                    textAlign: 'center',
                                    marginTop: '3%',
                                  }}>
                                  {item.color ? item.color : 'MIX'}
                                </Text>
                                {ex < value?.tableData?.length - 1 && (
                                  <Text
                                    style={{marginTop: '3%', color: '#000'}}>
                                    ,{' '}
                                  </Text>
                                )}
                              </React.Fragment>
                            ))}
                            {value.tableData.length > 4 && (
                              <Text style={{textAlign: 'center', margin: 5}}>
                                {' '}
                              </Text>
                            )}
                          </View>
                          <View
                            style={{flexDirection: 'row', flexWrap: 'wrap'}}>
                            {value?.columns?.map((item, l) => (
                              <React.Fragment key={l}>
                                <Text
                                  style={{
                                    color: '#000',
                                    textAlign: 'center',
                                    marginTop: '2%',
                                    ...(l % 4 === 3 ? {color: 'black'} : {}),
                                  }}>
                                  {item}
                                </Text>
                                {l < value.columns.length - 1 && (
                                  <Text style={{marginTop: '2%'}}> /</Text>
                                )}
                              </React.Fragment>
                            ))}
                          </View>
                        </View>
                        <View style={{width: '30%'}}>
                          <Div ml={10}>
                            <Text style={{fontWeight: '700'}}>
                              Quantity:{' '}
                              {value.SizeandQties.reduce(
                                (sum, item) => sum + item.quantity,
                                0,
                              )}
                            </Text>
                            <Text style={{fontSize: 18}}></Text>
                          </Div>
                        </View>

                        <Div ml={6} style={{width: '10%'}}>
                          <TouchableOpacity
                            onPress={() => {
                              handleEdit(value?.productID);
                            }}>
                            <MaterialCommunityIcons
                              name={'square-edit-outline'}
                              color={'#2196F3'}
                              size={25}
                            />
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => handleDeleteDesign(value?.designNo)}
                            style={{marginTop: '85%'}}>
                            <MaterialCommunityIcons
                              name={'delete'}
                              color={'#f87171'}
                              size={25}
                            />
                          </TouchableOpacity>
                        </Div>
                      </Flex>
                    ))}
                  </Div>
                )}
              </View>
            ))}
          </ScrollView>
        </Div>
      </Div>

      <View
        style={{
          marginTop: 10,
        }}>
        <Container pl="10%" pr="10%">
          <ButtonViolet
            text="PROCEED TO CHECKOUT"
            onPress={() => handleCheckout()}
          />
        </Container>
        <Container pl="20%" pr="20%" mt={10}>
          <ButtonViolet text="SCAN PRODUCT" onPress={backToScan} />
        </Container>
        <Container pl="20%" pr="20%" mt={10}>
          <ButtonViolet
            text="Back to Home screen "
            onPress={() => {
              props.navigation.navigate('Dashboard');
            }}
          />
        </Container>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          handleCancel();
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text color="#27272a" bold size={16}>
              Design No: {designNo}
            </Text>
            <Div
              mt={10}
              style={{justifyContent: 'center', alignItems: 'center'}}>
              <ScrollView horizontal>
                <View width={'100%'}>
                  <View style={[styles.row, styles.headerRow]}>
                    <Text style={[styles.cellx, styles.headerText]}>Color</Text>
                    {columns.map(size => (
                      <Text key={size} style={[styles.headerText, styles.cell]}>
                        {size}
                      </Text>
                    ))}
                  </View>

                  <FlatList
                    data={tableData}
                    renderItem={renderRow}
                    keyExtractor={(item, index) => index.toString()}
                  />
                  {renderTotalsRow()}
                </View>
              </ScrollView>

              <Flex mt={30} middle spaceb width="100%">
                <Div width="35%">
                  <TouchableOpacity
                    style={[
                      {
                        marginLeft: 3,
                        borderRadius: 20,
                        paddingHorizontal: 25,
                        paddingVertical: 10,
                        elevation: 2,
                        backgroundColor: '#f87171',
                      },
                    ]}
                    onPress={() => handleCancel()}>
                    <Text center bold color={colors.white}>
                      Cancel
                    </Text>
                  </TouchableOpacity>
                </Div>

                <Flex middle spaceb width="55%">
                  {isEdit ? null : (
                    <Div>
                      <TouchableOpacity
                        style={[styles.button]}
                        onPress={() => handleSave('plus')}>
                        <Text center bold color={colors.white}>
                          Add
                        </Text>
                      </TouchableOpacity>
                    </Div>
                  )}

                  <Div style={{}} ml={isEdit ? 'auto' : 0}>
                    <TouchableOpacity
                      style={[styles.button]}
                      onPress={() => handleSave('add')}>
                      <Text center bold color={colors.white}>
                        Save
                      </Text>
                    </TouchableOpacity>
                  </Div>
                  {/* <TouchableOpacity
                    style={[styles.button, {marginLeft: 6}]}
                    onPress={() => handleSave('add')}>
                    <Text center bold color={colors.white}>
                      Save
                    </Text>
                  </TouchableOpacity> */}
                </Flex>
              </Flex>
            </Div>
          </View>
        </View>
      </Modal>
    </_LayoutScanner>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 20,
    paddingHorizontal: 25,
    paddingVertical: 10,
    elevation: 2,
    backgroundColor: '#2196F3',
  },
  centeredView: {
    backgroundColor: 'rgba(0,0,0,0.1)',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    // alignItems: 'center',
    shadowColor: 'rgba(0,0,0,0.4)',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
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
    width: 70, // Fixed width for consistent layout
  },
  cellx: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    textAlign: 'center',
    width: 120, // Fixed width for the color column
  },
  input: {
    color: '#000',
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 5,
    textAlign: 'center',
    width: 70, // Matches column width
  },
  headerText: {
    fontWeight: 'bold',
    backgroundColor: '#e9ecef',
    width: 120,
  },
});

export default AllOrderPacking;

[
  {
    Carton: 1,
    Products: [
      {
        SizeandQties: [],
        columns: [],
        designNo: '',
        id: '',
        productID: 23, //dummy id just for example
        tableData: [],
      },
      {
        SizeandQties: [],
        columns: [],
        designNo: '',
        id: '',
        productID: 23, //dummy id just for example
        tableData: [],
      },
    ],
  },
  {
    Carton: 2,
    Products: [
      {
        SizeandQties: [],
        columns: [],
        designNo: '',
        id: '',
        productID: 23, //dummy id just for example
        tableData: [],
      },
      {
        SizeandQties: [],
        columns: [],
        designNo: '',
        id: '',
        productID: 23, //dummy id just for example
        tableData: [],
      },
    ],
  },
  {
    Carton: 3,
    Products: [
      {
        SizeandQties: [],
        columns: [],
        designNo: '',
        id: '',
        productID: 23, //dummy id just for example
        tableData: [],
      },
      {
        SizeandQties: [],
        columns: [],
        designNo: '',
        id: '',
        productID: 23, //dummy id just for example
        tableData: [],
      },
    ],
  },
];
