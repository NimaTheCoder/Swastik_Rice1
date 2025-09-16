import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  Modal,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import * as UI from '../../components/UI/UI';
import {colors, fonts} from '../../components/Design';
// import Modal from 'react-native-modal';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Date as DateUtility} from '../../utility/Utility';

const OrderDetailsModal = props => {
  return (
    <Modal
      visible={props.showModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => {
        props.hideModal();
      }}>
      <KeyboardAwareScrollView
        style={{flex: 1}}
        keyboardShouldPersistTaps="always">
        <UI.Div
          bg="#fff"
          width={320}
          pl={15}
          pt={20}
          pb={50}
          pr={15}
          maxwidth="98%"
          ml="auto"
          mr="auto"
          o={8}>
          <UI.Flex end>
            <TouchableOpacity
              onPress={() => {
                props.hideModal();
              }}>
              <AntDesign name="closecircleo" size={20} color="#aaa" />
            </TouchableOpacity>
          </UI.Flex>
          <UI.Text
            center
            font={fonts.mb}
            mb={10}
            size={18}
            color={colors.violet}>
            ORDER DETAILS
          </UI.Text>
          <UI.Text
            lineh={20}
            center
            font={fonts.mm}
            size={12}
            mb={0}
            color="#777">
            <UI.Text bold>Order No.:</UI.Text>{' '}
            {props.orderDetailsData[0].orderNo} {'  '}
            <UI.Text bold> Order Date:</UI.Text>{' '}
            {DateUtility.YYMMtoDDMM(
              DateUtility.ConverDate(props.orderDetailsData[0].orderDate),
            )}{' '}
            {'\n'}
          </UI.Text>
          {props.orderDetailsData.length > 0
            ? props.orderDetailsData.map((item, i) => {
                return (
                  <UI.Flex
                    key={i}
                    spaceb
                    wrap
                    mt={5}
                    p={5}
                    style={style.dateBox}>
                    <UI.Div width="100%">
                      <UI.Text
                        size={13}
                        bold
                        font={fonts.mm}
                        color={colors.blue}>
                        Design : {item.designNo}
                      </UI.Text>
                    </UI.Div>
                    <UI.Div width="50%">
                      <UI.Text size={13} font={fonts.mm} color="#444">
                        Size : {item.size}
                      </UI.Text>
                    </UI.Div>
                    <UI.Div width="50%">
                      <UI.Text size={13} right font={fonts.mm} color="#444">
                        Qt.: {item.orderedQty} Pcs.
                      </UI.Text>
                    </UI.Div>
                  </UI.Flex>
                );
              })
            : null}
        </UI.Div>
      </KeyboardAwareScrollView>
    </Modal>
  );
};
export default OrderDetailsModal;

const style = StyleSheet.create({
  dateBox: {
    color: colors.tute,
    borderColor: colors.tute,
    borderWidth: 1,
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center',
  },
});
