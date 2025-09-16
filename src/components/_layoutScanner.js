import React from 'react';
import Global from '../utility/Global';
import {StatusBar, View, SafeAreaView} from 'react-native';
// import Tools from "../components/UI/Tools";
import LinearGradient from 'react-native-linear-gradient';
import Footer from './Footer';
import HeaderScanner from './HeaderScanner';

export default class _LayoutScanner extends Global {
  constructor(props) {
    super(props);
    //this.tools = React.createRef();
  }
  // componentDidMount() {
  //     try {
  //         this.setTools(this.tools)
  //     }
  //     catch (Ex) {
  //         console.log(Ex);
  //     }
  // }
  render() {
    return (
      <View style={{flex: 1, backgroundColor: '#067c99'}}>
        <StatusBar backgroundColor="#067c99" barStyle="light-content" />
        <SafeAreaView style={{flex: 1}}>
          <HeaderScanner
            title={this.props.headerTitle}
            goback={this.props.goBack}
            {...this.props}
          />

          <LinearGradient
            start={{x: 0.8, y: 0}}
            locations={[0, 0.9]}
            end={{x: 0, y: 0}}
            colors={['#e8f2fe', '#f3f1fe']}
            style={{flex: 1, width: '100%'}}>
            {this.props.children}
          </LinearGradient>
          {this.props.footer == true ? <Footer {...this.props} /> : null}
          {this.props.tools != undefined ? this.props.tools : null}
        </SafeAreaView>
      </View>
    );
  }
}
