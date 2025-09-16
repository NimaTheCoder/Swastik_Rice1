import React from 'react'
import { View, StatusBar } from 'react-native'
import Tools from "../components/UI/Tools";

import GlobalContext from "../context/GlobalContext";


export default class _LayoutFn extends React.Component {
    static contextType=GlobalContext;
    constructor(props) {
        super(props)
    }
    // componentDidMount() {
    //     this.context.setTools(this.tools)
    // }
    render() {
        
        return (
            <>
                <StatusBar backgroundColor="#067c99" />
                <View style={{ backgroundColor: '#f8f8f8', flex: 1, width: '100%' }}>
                    {
                        this.props.children
                    }
                </View>
            </>
        )
    }
}