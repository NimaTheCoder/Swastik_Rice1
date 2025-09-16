import React from 'react'
import { RefreshControl, ScrollView, Alert } from 'react-native'
import Global from '../utility/Global'
import _Layout from '../components/_Layout'
import * as UI from '../components/UI/UI'
import { fonts, colors } from '../components/Design'

import CatalogueItem from '../components/ShareCatalogue/CatalogueItem'
import _Catalogue from '../../BAL/_Catalogue'
import Tools from '../components/UI/Tools'

export default class ShareCatalogue extends Global {
    constructor(props) {
        super(props)
        this.action = new _Catalogue();
        this.toolsRef=React.createRef();
        this.state = {
            catalogList: [],
            cartCount:0
        }
        this._openLoader=this._openLoader.bind(this)
        this._closeLoader=this._closeLoader.bind(this)
        this._getUCRD=this._getUCRD.bind(this)
    }

    componentDidMount() {
        this.allCatalog()
        this._focused = this.props.navigation.addListener('focus', () => {
            const cartCount=this.getCartCount();
            this.setState({
                cartCount:cartCount
            })
        })
       
    }
    componentWillUnmount(){
        this._focused();
    }
    async allCatalog() {
        timeOut30 = setTimeout(() => {
            Alert.alert("", "Please try again later")
        }, 30000)
        this.setState({
            refreshing: true,
        })
        this.action.getShareCatalogueList()
            .then(async (response) => {
                if (response != false) {
                    clearTimeout(timeOut30);
                    this.setState({
                        catalogList: response,
                        refreshing: false,
                    })
                }
            });
    }
    _onRefresh() {
        this.allCatalog()
    }
    _openLoader(){
        this.toolsRef.showLoader();
    }
    _closeLoader(){
        this.toolsRef.hideLoader();
    }
    async _getUCRD(){
      return this.getUCRD();
    }
    render() {
        return (
            <_Layout tools={<Tools ref={(ref)=>{this.toolsRef=ref}}/>} title="Catalogue Share" cartCount={this.state.cartCount} {...this.props}>
                <ScrollView refreshControl={
                    <RefreshControl refreshing={this.state.refreshing} onRefresh={this._onRefresh.bind(this)} />
                }>
                    <UI.Container>
                        <UI.Flex wrap middle p={10}>
                            {
                                (this.state.catalogList.length > 0) ? this.state.catalogList.map((item, i) => {
                                    return <CatalogueItem _getUCRD={this._getUCRD} openLoader={this._openLoader} closeLoader={this._closeLoader} key={i} {...item} {...this.props} />
                                })
                                    :
                                    <UI.Flex width="100%" center mt={170}>
                                        <UI.Text font={fonts.mm} color={colors.violet} size={17}>No designs found.</UI.Text>
                                    </UI.Flex>
                            }
                        </UI.Flex>
                    </UI.Container>
                </ScrollView>
            </_Layout>
        )
    }
}