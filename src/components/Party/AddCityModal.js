import React, {useEffect, useRef, useState} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  Keyboard,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {colors, fonts} from '../Design';
import * as UI from '../UI/UI';
import _Party from '../../../BAL/_Party';
import bal_Home from '../../../BAL/_Party';

const AddCityModal = ({showModal, hideModal, navigation}) => {
  const [cityName, setCityName] = useState('');
  const [btnLoading, setBtnLoading] = useState(false);

  const action = useRef(new _Party()).current;
  const balHome = new bal_Home();
  // State dropdown states
  const [stateName, setStateName] = useState('');
  const [stateID, setStateID] = useState('');
  const [isStateVisible, setIsStateVisible] = useState(false);
  const [stateList, setStateList] = useState([]);
  const [stateLoading, setStateLoading] = useState([]);

const handleSaveCity = async () => {

  if (!cityName || cityName.trim() === '' || !stateID) {
    alert('Please enter a city name and select a state');
    return;
  }

  setBtnLoading(true);

  try {
    const payload = {
      name: cityName.trim(),
      stateid: stateID,
    };

    console.log('🚀 Saving city with payload:', payload);

    const response = await action.createCity(payload);
    // console.log('API Response:', response);

   
    if (response.success) {
    
      setCityName('');
      setStateName('');
      setStateID(null);

      hideModal();
      alert(response.message); 
    } else {
      alert(response.message);
    }
  } catch (error) {
    console.error(' Error saving city:', error);
    alert('Failed to save city. Please try again.');
  } finally {
    setBtnLoading(false);
  }
};


// const handleSaveCity = async () => {
  
//   if (!cityName || cityName.trim() === '' || !stateID) {
//     alert('Please enter a city name and select a state');
//     return;
//   }

//   setBtnLoading(true);

//   try {
//     const payload = {
//       name: cityName.trim(),
//       stateid: stateID,
//     };

//     console.log('🚀 Saving city with payload:', payload);

//     const response = await action.createCity(payload);
//     console.log('API Response:', response);

//     if (response.success) {
//       const savedCity = cityName.trim(); 

//       // Reset fields
//       setCityName('');
//       setStateName('');
//       setStateID(null);

//       hideModal();
//       alert(response.message);


//       if (typeof openAddPartyModal === 'function') {
//         openAddPartyModal(savedCity);
//       }
//     } else {
//       alert(response.message);
//     }
//   } catch (error) {
//     console.error(' Error saving city:', error);
//     alert('Failed to save city. Please try again.');
//   } finally {
//     setBtnLoading(false);
//   }
// };



  const loadStateList = async ID => {
    setStateList([]);
    setStateLoading(true);

    try {
      const response = await action.getAllStates();
      console.log('Raw API response:', response);

      if (response && response.length > 0) {
        const allStates = response.map(state => ({
          id: state.stateID,
          name: state.stateName,
        }));
        setStateList(allStates);
      }
    } catch (err) {
      console.error('Component search error:', err);
    } finally {
      setStateLoading(false);
    }
  };

  useEffect(() => {
    loadStateList();
  }, []);

  return (
    <Modal
      visible={showModal}
      transparent={true}
      animationType="slide"
      onRequestClose={hideModal}>
      <View style={style.centeredView}>
        <View style={style.modalView}>
          <KeyboardAwareScrollView
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}>
            <UI.Div>
              {/* Close Button */}
              <UI.Flex end>
                <TouchableOpacity
                  onPress={() => {
                    setCityName('');
                    setStateName('');
                    setStateID(null);
                    hideModal();
                  }}>
                  <AntDesign name="closecircleo" size={20} color="#000" />
                </TouchableOpacity>
              </UI.Flex>

              {/* Header */}
              <UI.Text
                center
                font={fonts.mb}
                mb={10}
                size={18}
                color={colors.violet}>
                ADD NEW CITY
              </UI.Text>
              <UI.Text center font={fonts.mm} size={12} mb={30} color="#777">
                Submit City Details & Click “Add New City” Button To Save
              </UI.Text>

              {/* Form Scrollable */}
              <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{padding: 30}}>
                <UI.Div mb={80}>
                  {/* City Name Input */}
                  <UI.InputBlue
                    mb={20}
                    full
                    placeholder="City Name"
                    icon="location-pin"
                    value={cityName}
                    onFocus={() => {
                      // close dropdown when input focused
                      setIsStateVisible(false);
                    }}
                    onChangeText={value => setCityName(value)}
                  />

                  {/* State Dropdown */}
                  <UI.InputDropdown3
                    placeholder="Select State"
                    icon="pushpin"
                    icontype="b"
                    value={stateName}
                    isOpen={isStateVisible}
                    data={stateList}
                    onToggle={() => {
                      // close keyboard when dropdown opened
                      Keyboard.dismiss();
                      setIsStateVisible(prev => !prev);
                    }}
                    onSelect={item => {
                      Keyboard.dismiss();
                      setIsStateVisible(false);

                      if (item === null) {
                        setStateName('');
                        setStateID(null);
                      } else {
                        setStateName(item.name); // ✅ show name
                        setStateID(item.id); // ✅ save id
                      }
                    }}
                    mb={80}
                  />
                </UI.Div>

                {/* Save button */}
                <UI.Div mt={40}>
                  <UI.ButtonViolet
                    loading={btnLoading}
                    text="ADD NEW CITY"
                    onPress={handleSaveCity}
                  />
                </UI.Div>
              </ScrollView>
            </UI.Div>
          </KeyboardAwareScrollView>
        </View>
      </View>
    </Modal>
  );
};

export const style = StyleSheet.create({
  centeredView: {
    backgroundColor: 'rgba(0,0,0,0.1)',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    height: 600,
    backgroundColor: 'white',
    borderRadius: 20,
    width: '90%',
    padding: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  // ✅ Dropdown Styling Fix
  //   dropdownStyle: {
  //     borderWidth: 1,
  //     borderColor: '#ddd',
  //     borderRadius: 8,
  //     marginTop: 5,
  //     backgroundColor: '#fff',
  //     elevation: 3,
  //     maxHeight: 100, // stops overflow
  //   },
  itemStyle: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },
  itemTextStyle: {
    fontSize: 14,
    color: '#333',
  },
});

export default AddCityModal;
