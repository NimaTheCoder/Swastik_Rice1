import React from 'react';
import Global from '../utility/Global';
import _Layout from '../components/_Layout';
import PDFView from 'react-native-view-pdf';
import {Alert} from 'react-native';
import Share from 'react-native-share';
import Tools from '../components/UI/Tools';
import _Catalogue from '../../BAL/_Catalogue';

export default class PDFCatalogue extends Global {
  constructor(props) {
    super(props);
    this.toolsRef = React.createRef();
    this.state = {
      cartCount: 0,
      page: false,
      id: '',
      Name: '',
      URL: '',
    };
    this.sharePDF = this.sharePDF.bind(this);
  }
  componentDidMount() {
    this._focused = this.props.navigation.addListener('focus', () => {
      const {id, Name} = {...this.props.route.params.PDFobj};
      const cartCount = this.getCartCount();
      this.setState({
        cartCount: cartCount,
        page: true,
        id: id,
        name: Name,
      });
      new _Catalogue().getShareCataloguePDF(id).then(result => {
        if (result != false) {
          const file = result.pdf;
          this.setState({
            URL: file,
          });
        }
      });
    });
    this._blur = this.props.navigation.addListener('blur', () => {
      this.setState({
        cartCount: 0,
        page: false,
        title: '',
        id: '',
        name: '',
        URL: '',
      });
    });
  }
  componentWillUnmount() {
    this._focused();
    this._blur();
  }
  sharePDF = async () => {
    const id = this.state.id;
    this.toolsRef.showLoader();
    const result = await new _Catalogue().getShareCataloguePDF(id);
    if (result != false) {
      const file = 'data:application/pdf;base64,' + result.pdf;
      let response = await this.getUCRD();
      let comName = response.COMPANY;
      let userName = response.NAME;
      const shareOptions = {
        title: this.state.name,
        filename: this.state.name,
        subject: this.state.name,
        message: `${userName} from ${comName} has shared the below catalog for you to view via Garments Mantra, You can also view it on web from the link on the catalog.`,
        url: file,
      };
      this.toolsRef.hideLoader();
      try {
        const ShareResponse = await Share.open(shareOptions);
      } catch (error) {
        console.log(error);
      }
    } else {
      this.toolsRef.hideLoader();
    }
  };

  render() {
    return this.state.page == false ? null : (
      <_Layout
        tools={
          <Tools
            ref={ref => {
              this.toolsRef = ref;
            }}
          />
        }
        {...this.props}
        sharePDF={this.sharePDF}
        share={true}
        title={this.state.name}
        cartCount={this.state.cartCount}>
        {this.state.URL != '' ? (
          <PDFView
            fadeInDuration={250.0}
            style={{flex: 1}}
            resource={encodeURI(this.state.URL)}
            resourceType={'base64'}
            onError={error => {
              Alert.alert('This is a invalid PDF');
            }}
          />
        ) : null}
      </_Layout>
    );
  }
}
