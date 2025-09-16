/*-------------with all challans details*/
import React from 'react'
import { ScrollView, RefreshControl, StyleSheet, TouchableOpacity } from 'react-native'
import _Layout from '../components/_Layout'
import * as UI from '../components/UI/UI'
import { fonts, colors } from '../components/Design'
import Global from '../utility/Global'
import MyOrderItem from '../components/MyOrders/MyOrderItem'
import Tools from "../components/UI/Tools";
import _MyOrders from '../../BAL/_MyOrders'

export default class MyOrderDetails extends Global {
    constructor(props) {
        super(props)
        this.action = new _MyOrders();
        this.toolsRef=React.createRef();
        this.state = {
            refreshing: false,
            data: null,
            orderQuentity:0
        }

    }
    componentDidMount() {
        this._focus = this.props.navigation.addListener('focus', () => {
            this._onRefresh();
        })
    }
    componentWillUnmount() {
        this._focus();
    }
   async _onRefresh() {
        try {
            this.setState({
                data: null
            })
            
            const { id } = this.props.route.params;
            const { qt } = this.props.route.params;
            if (id != null && id != undefined) {
                //console.log(id)
                this.toolsRef.showLoader()
                const response =await this.action.getOrderDetails(id);
                //console.log(response)
                if (response != false) {
                    this.setState({
                        data: response,
                        orderQuentity:qt
                    })
                }
                this.toolsRef.hideLoader()

            }
        }
        catch (ex) { }
    }
    render() {
        return (
            <_Layout tools={<Tools ref={(ref)=>{this.toolsRef=ref}}/>} carthide={true} title="Order Details" {...this.props}>
                <UI.Div p={10}>
                    {
                        this.state.data != null ? <MyOrderItem orderQuentity={this.state.orderQuentity} details={this.state.data} /> : null
                    }
                </UI.Div>
            </_Layout>
        )
    }

}
const style = StyleSheet.create({
    dateBox: {
        color: colors.tute,
        borderBottomColor: colors.tute,
        borderBottomWidth: 1,
        fontWeight: 'bold',
        fontSize: 12,
        paddingTop: 5,
        paddingBottom: 5,
        marginLeft: 10,
        marginRight: 10,
        height: 30,
        textAlign: 'center'
    },
    actionIcon: {
        marginLeft: 20,
    },
    badg: {
        backgroundColor: colors.tute,
        height: 10,
        width: 10,
        borderRadius: 20,
        marginLeft: 'auto',
        marginBottom: -12,
        position: 'relative',
        zIndex: 99,
    }

})