import React, { Component } from 'react';
import { StyleSheet, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import * as UI from '../UI/UI'
import { images, screen, colors } from '../Design'


class Tools extends Component {
    constructor(props) {
        super(props);
        this.state = {
            loader: false,
            confirm: false,
            alert: false,
            component: null
        }
    }
    showLoader = () => {
        try {
            this.setState((prevState, props) => {
                return {
                    loader: true,
                };
            }, () => {
                let component = this.loader();
                this.setState({
                    component: component
                })
            })
        } catch (ex) { }
    }
    hideLoader = () => {
        try {
            this.hideTools();
        } catch (ex) { }
    }
    alert = (title, description, ok) => {
        try {
            this.setState((prevState, props) => {
                return {
                    loader: false,
                    confirm: false,
                    alert: true,
                };
            }, () => {
                let component = this.alertBox(title, description, ok);
                this.setState({
                    component: component
                })
            })
        } catch (ex) { }
    }
    hideTools = () => {
        try {
            this.setState({
                loader: false,
                confirm: false,
                alert: false,
                component: null
            })
        } catch (ex) { }
    }
    confirm = (title, description, ok, cancel) => {
        try {
            this.setState((prevState, props) => {
                return {
                    loader: false,
                    confirm: true,
                    alert: false,
                };
            }, () => {
                this.setState({
                    component: this.confirmBox(title, description, ok, cancel)
                })
            })
        } catch (ex) { }
    }
    loader = () => {
        return (
            (this.state.loader === true) ?
                <UI.Div style={style.loaderBg}>
                    <UI.Flex center middle bg="#fff" o={5} width={250} p={10}>
                        <UI.Div width={80}>
                            <ActivityIndicator size={60} color="#2ac8ec" />
                            <Image source={images.Loader} style={style.logo} />
                        </UI.Div>
                        <UI.Div width={160} pl={10}>
                            <UI.Text bold size={17} color="#222">Please wait...</UI.Text>
                        </UI.Div>

                    </UI.Flex>
                </UI.Div>
                :
                null
        )
    }
    confirmBox = (title, description, ok, cancel) => {
        return (
            (this.state.confirm === true) ?
                <UI.Div style={style.loaderBg}>
                    <UI.Flex column bg="#fff" o={5} minwidth={300} maxwidth={300} width={300} p={10}>
                        <UI.Flex middle>
                            <UI.Div width={40} minwidth={40} maxwidth={40}>
                                <Image source={images.Loader} style={style.logoConfiorm} />
                            </UI.Div>
                            <UI.Div width={260} minwidth={260} maxwidth={260}>
                                <UI.Text bold size={16} color="#222">{title}</UI.Text>
                            </UI.Div>
                        </UI.Flex>
                        <UI.Div ml={40} minwidth={240} maxwidth={240} width={240} mt={5}>
                            <UI.Text size={13} color="#5e5e5e">{description}</UI.Text>
                        </UI.Div>
                        <UI.Flex end middle ml={40} minwidth={240} maxwidth={240} width={240} mt={15}>

                            <TouchableOpacity activeOpacity={.6} onPress={() => {
                                if (cancel != undefined && typeof cancel == "function") {
                                    cancel();
                                }
                                this.hideTools();
                            }}>
                                <UI.Text color="#0daed2" size={12}>Cancel</UI.Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={style.confirm} activeOpacity={.6} onPress={() => {
                                if (ok != undefined && typeof ok == "function") {
                                    ok();
                                }
                                this.hideTools();
                            }}>
                                <UI.Text color="#fff" size={12}>Ok</UI.Text>
                            </TouchableOpacity>
                        </UI.Flex>
                    </UI.Flex>
                </UI.Div>
                :
                null
        )
    }
    alertBox = (title, description, ok) => {
        return (
            (this.state.alert === true) ?
                <UI.Div style={style.loaderBg}>
                    <UI.Flex column bg="#fff" o={5} minwidth={300} maxwidth={300} width={300} p={10}>
                        <UI.Flex middle>
                            <UI.Div width={40} minwidth={40} maxwidth={40}>
                                <Image source={images.Loader} style={style.logoConfiorm} />
                            </UI.Div>
                            <UI.Div width={260} minwidth={260} maxwidth={260}>
                                <UI.Text bold size={16} color="#222">{title}</UI.Text>
                            </UI.Div>
                        </UI.Flex>
                        <UI.Div ml={40} minwidth={240} maxwidth={240} width={240} mt={5}>
                            <UI.Text size={13} color="#5e5e5e">{description}</UI.Text>
                        </UI.Div>
                        <UI.Flex end middle ml={40} minwidth={240} maxwidth={240} width={240} mt={15}>
                            <TouchableOpacity style={style.confirm} activeOpacity={.6} onPress={() => {
                                this.hideTools()
                                if (ok != undefined) {
                                    ok()
                                }
                            }}>
                                <UI.Text color="#fff" size={12}>Ok</UI.Text>
                            </TouchableOpacity>
                        </UI.Flex>
                    </UI.Flex>
                </UI.Div>
                :
                <UI.Div> </UI.Div>
        )
    }
    render() {
        return (
            <>
                {this.state.component}
            </>

        )
    }
}

export default Tools;

const style = StyleSheet.create({
    loaderBg: {
        display: "flex",
        width: "100%",
        flex: 1,
        height: screen.h('100%'),
        position: "absolute",
        top: 0,
        left: 0,
        elevation: 999999999999999,
        zIndex: 999999999999999,
        backgroundColor: "rgba(1,1,1,.4)",
        justifyContent: "center",
        alignItems: "center"
    },
    logo: {
        height: 16,
        width: 27,
        resizeMode: 'stretch',
        position: 'absolute',
        top: 21,
        left: 26,
    },
    logoConfiorm: {
        height: 16,
        width: 27,
        resizeMode: 'stretch',
        position: 'absolute',
        left: 0,
        top: -8
    },
    btnYes: {
        height: 16,
        width: 27,
        backgroundColor: colors.blue
    },
    confirm: {
        backgroundColor: "#0daed2",
        paddingLeft: 15,
        paddingRight: 15,
        paddingTop: 2,
        paddingBottom: 2,
        marginLeft: 15,
        borderRadius: 2
    }

})