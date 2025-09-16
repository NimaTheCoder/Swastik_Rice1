import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import * as UI from '../../components/UI/UI';
import {colors, fonts} from '../../components/Design';
import {Date as DateUtility} from '../../utility/Utility';
const Item = props => {
  return (
    <TouchableOpacity
      onPress={() => {
        props.dispatchDetails(props.challanNo);
      }}>
      <UI.Div mb={10}>
        <UI.Div style={style.body} o={5} p={10} bg="#fff">
          <UI.Div pb={10}>
            <UI.Text size={13} font={fonts.mm} color="#444">
              {props.partyName}
            </UI.Text>
            <UI.Flex spaceb mt={5}>
              <UI.Text size={13} font={fonts.mm} color="#444">
                Order No : {props.orderNo}
              </UI.Text>
              <UI.Text size={13} font={fonts.mm} color="#444">
                {DateUtility.YYMMtoDDMM(
                  DateUtility.ConverDate(props.challanDate),
                )}
              </UI.Text>
            </UI.Flex>
            <UI.Flex spaceb mt={5}>
              <UI.Text size={13} font={fonts.mm} color="#444">
                Challan No.: {props.challanNo}
              </UI.Text>
              <UI.Text size={13} font={fonts.mm} color="#444">
                Total Qt.: {props.totalQuantity}
              </UI.Text>
            </UI.Flex>
          </UI.Div>
        </UI.Div>
      </UI.Div>
    </TouchableOpacity>
  );
};

const style = StyleSheet.create({
  body: {
    borderColor: colors.blue,
    borderWidth: 1,
  },
  name: {
    borderBottomColor: colors.blue,
    borderBottomWidth: 1,
    marginBottom: 5,
  },
});

export default Item;
