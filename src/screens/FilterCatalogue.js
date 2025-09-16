import React from 'react';
import Global from '../utility/Global';
import _Layout from '../components/_Layout';
import {ScrollView, TouchableOpacity, StyleSheet, Platform} from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import {colors, fonts} from '../components/Design';
import * as UI from '../components/UI/UI';
import _Filter from '../../BAL/_Filter';
import Tools from '../components/UI/Tools';

export default class FilterCatalogue extends Global {
  constructor(props) {
    super(props);
    this.action = new _Filter();
    this.toolsRef = React.createRef();
    this.state = {
      attr: null,
      subAttr: null,
      activeAttr: 0,
      activeSubAttr: 0,
      cartCount: 0,
    };
  }
  async componentDidMount() {
    this.resetTab();
    this._focused = this.props.navigation.addListener('focus', () => {
      this.setState({
        cartCount: this.getCartCount(),
      });
    });
  }
  componentWillUnmount() {
    this._focused();
  }
  async resetTab(redirectHome) {
    this.toolsRef.showLoader();
    let data = await this.action.getFilterPointers();
    let attr = [],
      subAttr = [];
    for (let item of data) {
      attr.push({ID: item.attributeID, attr: item.attributeName, show: false});
      if (item.getSubAttrtibute != null && item.getSubAttrtibute.length > 0) {
        let subAttribute = [];
        for (let sub of item.getSubAttrtibute) {
          subAttribute.push({
            subattributeID: sub.subattributeID,
            subattributeName: sub.subattributeName,
            isSelected: false,
          });
        }
        subAttr.push({
          ID: item.attributeID,
          subAttr: subAttribute,
          show: false,
        });
      }
    }
    attr.push({ID: 'P01', attr: 'MRP', show: false});
    subAttr.push({
      ID: 'P01',
      subAttr: [
        {
          isprice: true,
          subattributeID: '0-500',
          subattributeName: '< 500',
          isSelected: false,
          show: false,
        },
        {
          isprice: true,
          subattributeID: '500-1000',
          subattributeName: '500-1000',
          isSelected: false,
          show: false,
        },
        {
          isprice: true,
          subattributeID: '1000-2000',
          subattributeName: '1000 - 2000',
          isSelected: false,
          show: false,
        },
        {
          isprice: true,
          subattributeID: '2000-5000',
          subattributeName: '2000 - 5000',
          isSelected: false,
          show: false,
        },
        {
          isprice: true,
          subattributeID: '5000-99999',
          subattributeName: '> 5000',
          isSelected: false,
          show: false,
        },
      ],
    });
    if (attr.length > 0) {
      attr[0].show = true;
      this.setState({
        attr: attr,
        subAttr: subAttr,
      });
    }
    if (redirectHome == true) {
      this.props.navigation.navigate('Catalogue', {
        priceList: null,
        subAttrList: null,
      });
    }
    this.toolsRef.hideLoader();
  }
  tabChange(id) {
    this.toolsRef.showLoader();
    let {attr} = {...this.state};
    let {subAttr} = {...this.state};
    for (let item in attr) {
      attr[item].show = false;
    }
    const index = attr.findIndex(x => x.ID === id);
    const subindex = subAttr.findIndex(x => x.ID === id);
    //console.log(index)
    if (index != -1) {
      let item = attr[index];
      item.show = true;
    }
    this.setState({
      attr: attr,
      activeAttr: index,
      activeSubAttr: subindex,
    });
    this.toolsRef.hideLoader();
  }
  checkChange(id, attrID) {
    // this.toolsRef.showLoader();
    let {subAttr} = {...this.state};
    //console.log(id, attrID)
    for (let item of subAttr) {
      if (item.ID == attrID) {
        if (item.subAttr != null && item.subAttr.length > 0) {
          for (let sub of item.subAttr) {
            if (sub.isprice == undefined) {
              if (sub.subattributeID == id) {
                sub.isSelected = sub.isSelected == true ? false : true;
              }
            } else {
              if (sub.subattributeID == id) {
                sub.isSelected = sub.isSelected == true ? false : true;
              }
            }
          }
        }
      }
    }
    this.setState({
      subAttr: subAttr,
      //activeAttr: index
    });
    //this.toolsRef.hideLoader();
  }
  filterApply() {
    let {subAttr} = {...this.state};
    let subAttributeList = [];
    let priceList = [];
    for (let item of subAttr) {
      if (item.subAttr != null && item.subAttr.length > 0) {
        for (let sub of item.subAttr) {
          if (sub.isprice == undefined) {
            if (sub.isSelected == true) {
              subAttributeList.push(sub.subattributeID);
            }
          } else {
            if (sub.isSelected == true) {
              priceList.push(sub.subattributeID);
            }
          }
        }
      }
    }
    // console.log({
    //     priceList: priceList.join(','),
    //     subAttrList: subAttributeList.join(','),
    // })
    this.props.navigation.navigate('Catalogue', {
      priceList: priceList.join(','),
      subAttrList: subAttributeList.join(','),
    });
  }
  render() {
    return (
      <_Layout
        tools={
          <Tools
            ref={ref => {
              this.toolsRef = ref;
            }}
          />
        }
        cartCount={this.state.cartCount}
        {...this.props}>
        <UI.Flex middle spaceb bg="#067c99" p={10}>
          <UI.Text size={17} font={fonts.mm} color="#fff">
            FILTER
          </UI.Text>
          <UI.Flex>
            <TouchableOpacity
              style={style.btn}
              onPress={() => {
                this.resetTab(true);
              }}>
              <UI.Text color="#272727" size={12} font={fonts.mm}>
                Clear Filter
              </UI.Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={style.btn}
              onPress={() => {
                this.filterApply();
              }}>
              <UI.Text center color="#272727" size={12} font={fonts.mm}>
                Apply
              </UI.Text>
            </TouchableOpacity>
          </UI.Flex>
        </UI.Flex>
        <UI.Flex style={{flex: 1}}>
          <UI.Div bg="#eaf5ff" width="40%">
            <ScrollView>
              {this.state.attr != null
                ? this.state.attr.map((item, index) => {
                    return (
                      <TouchableOpacity
                        style={[
                          item.show == true ? {backgroundColor: '#fff'} : null,
                          {padding: 10},
                        ]}
                        key={index}
                        onPress={() => {
                          this.tabChange(item.ID);
                        }}>
                        <UI.Text color="#272727" size={12} font={fonts.mm}>
                          {item.attr}
                        </UI.Text>
                      </TouchableOpacity>
                    );
                  })
                : null}
            </ScrollView>
          </UI.Div>
          <UI.Div width="60%" bg="#fff">
            <ScrollView>
              {this.state.subAttr != null
                ? this.state.subAttr.map((item, index) => {
                    return (
                      <UI.Div
                        key={index}
                        style={[
                          index != this.state.activeSubAttr ? style.none : null,
                        ]}>
                        {item.subAttr != null
                          ? item.subAttr.map((item2, index2) => {
                              return (
                                <TouchableOpacity
                                  key={index2}
                                  style={{width: '100%'}}
                                  onPress={() => {
                                    this.checkChange(
                                      item2.subattributeID,
                                      item.ID,
                                    );
                                  }}>
                                  <UI.Flex middle mb={2}>
                                    <CheckBox
                                      style={{
                                        margin: Platform.OS == 'ios' ? 6 : 0,
                                      }}
                                      value={item2.isSelected}
                                      tintColors={{true: colors.violet}}
                                      onTouchEndCapture={() => {
                                        this.checkChange(
                                          item2.subattributeID,
                                          item.ID,
                                        );
                                      }}
                                    />
                                    <UI.Text
                                      color="#272727"
                                      size={12}
                                      font={fonts.mm}>
                                      {item2.subattributeName}
                                    </UI.Text>
                                  </UI.Flex>
                                </TouchableOpacity>
                              );
                            })
                          : null}
                      </UI.Div>
                    );
                  })
                : null}
            </ScrollView>
          </UI.Div>
        </UI.Flex>
      </_Layout>
    );
  }
}

export const style = StyleSheet.create({
  btn: {
    backgroundColor: '#fff',
    padding: 5,
    paddingLeft: 10,
    paddingRight: 10,
    marginLeft: 10,
    borderRadius: 60,
  },
  none: {
    display: 'none',
    opacity: 0,
  },
});
