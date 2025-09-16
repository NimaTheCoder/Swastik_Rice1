import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Modal,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import * as UI from '../../components/UI/UI';
import {colors, fonts} from '../../components/Design';
// import Modal from 'react-native-modal';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Date as DateUtility} from '../../utility/Utility';

const DispatchDetailsModal = props => {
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
            DISPATCH CHALLAN
          </UI.Text>
          <UI.Text
            lineh={20}
            center
            font={fonts.mm}
            size={12}
            mb={20}
            color="#777">
            <UI.Text bold>Order No.:</UI.Text> {props.challanDetails[0].orderNo}{' '}
            {'  '}
            <UI.Text bold> Order Date:</UI.Text>{' '}
            {DateUtility.YYMMtoDDMM(
              DateUtility.ConverDate(props.challanDetails[0].orderDate),
            )}{' '}
            {'\n'}
            <UI.Text bold> Challan No.:</UI.Text>{' '}
            {props.challanDetails[0].challanNo} {'  '}
            <UI.Text bold> Challan Date:</UI.Text>{' '}
            {DateUtility.YYMMtoDDMM(
              DateUtility.ConverDate(props.challanDetails[0].challanDate),
            )}{' '}
            {'\n'}
            {props.challanDetails[0].biltyNo != null ? (
              <>
                <UI.Text bold> Bilty No:</UI.Text>{' '}
                {props.challanDetails[0].biltyNo} {'\n'}
              </>
            ) : null}
            {props.challanDetails[0].salesInvoiceNo != null ? (
              <>
                <UI.Text bold> Sales Invoice No:</UI.Text>{' '}
                {props.challanDetails[0].salesInvoiceNo} {'\n'}
              </>
            ) : null}
            {props.challanDetails[0].salesInvoiceNo != null ? (
              <>
                <UI.Text bold> Transporter Name:</UI.Text>{' '}
                {props.challanDetails[0].transporterName} {'\n'}
              </>
            ) : null}
            {props.challanDetails[0].salesInvoiceNo != null ? (
              <>
                <UI.Text bold> Number of Carton:</UI.Text>{' '}
                {props.challanDetails[0].noofCarton} {'\n'}
              </>
            ) : null}
          </UI.Text>
          {props.challanDetails.length > 0
            ? props.challanDetails.map((item, i) => {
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
                        Qt.: {item.dispatchQuantity} Pcs.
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
export default DispatchDetailsModal;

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
