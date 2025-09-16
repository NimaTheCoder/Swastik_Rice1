import React from 'react'
import { StyleSheet } from 'react-native'
import * as UI from '../../components/UI/UI'
import { colors, fonts } from '../../components/Design'
import { Date as DateUtility } from '../../utility/Utility'
const Item = (props) => {
    let totalQT=0;
    return (
        <UI.Div mb={10}>
            <UI.Flex spaceb otl={10} otr={10} p={10} bg={colors.blue}>
                <UI.Text size={12} font={fonts.mb} color="#fff">Order No : {props.details[0].orderNo}</UI.Text>
                <UI.Text size={12} font={fonts.mb} color="#fff">Order Qt. : {props.orderQuentity}</UI.Text>
            </UI.Flex>
            <UI.Div style={style.body} obl={10} obr={10} p={10} bg="#fff">
                {
                    props.details.map((item, i) => {
                        totalQT+=item.totalQuantity;
                        return <UI.Div key={i} style={style.borderB} pb={10}>
                            <UI.Flex spaceb mt={5}>
                                <UI.Text size={12} font={fonts.mm} color="#555">Challan No.: {item.challanNo}</UI.Text>

                                <UI.Text size={12} font={fonts.mm} color="#555">Quantity: {item.totalQuantity}</UI.Text>
                            </UI.Flex>
                            <UI.Flex spaceb mt={5}>
                                <UI.Text size={12} font={fonts.mm} color="#555">{DateUtility.ConverDate(item.challanDate)}</UI.Text>

                            </UI.Flex>
                        </UI.Div>
                    })
                }

                <UI.Div>
                    <UI.Flex end bg={colors.blue} mt={-5}>
                        <UI.Text size={12} pr={5} pt={5} pb={5} font={fonts.mm} color="#fff">Total Dispatch Qt.: {totalQT}</UI.Text>
                    </UI.Flex>

                </UI.Div>
            </UI.Div>
        </UI.Div>
    )
}

const style = StyleSheet.create({
    body: {
        borderColor: colors.blue,
        borderWidth: 1,
    },
    name: {
        borderBottomColor: colors.blue,
        borderBottomWidth: 1,
        marginBottom: 5
    },
    borderB: {
        borderBottomColor: "#ddd",
        borderBottomWidth: 1,
        marginBottom: 5
    }
})

export default Item;