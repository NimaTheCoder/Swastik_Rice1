import React from 'react';
import {
  StyleSheet,
  Modal,
  Image,
  TouchableOpacity,
  TouchableNativeFeedback,
} from 'react-native';

import * as UI from '../UI/UI';
import {colors, fonts, images} from '../Design';

export default class SortCatalogue extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      Sort: [
        {
          id: 1,
          type: 'Name',
          value: 'Name A-Z',
          isapply: false,
          isacc: true,
        },
        {
          id: 1,
          type: 'Name',
          value: 'Name Z-A',
          isapply: false,
          isacc: false,
        },
        {
          id: 2,
          type: 'MRP',
          value: 'MRP High to Low',
          isapply: false,
          isacc: false,
        },
        {
          id: 2,
          type: 'MRP',
          value: 'MRP Low to High',
          isapply: false,
          isacc: true,
        },
        {
          id: 3,
          type: 'WSP',
          value: 'WSP High to Low',
          isapply: false,
          isacc: false,
        },
        {
          id: 3,
          type: 'WSP',
          value: 'WSP Low to High',
          isapply: false,
          isacc: true,
        },
      ],
      modalVisible: false,
    };
    this.handelSort = this.handelSort.bind(this);
  }
  showActionSheet() {
    this.setState({
      modalVisible: !this.state.modalVisible,
    });
  }

  handelSort(i, isApply, isAcc) {
    let {Sort} = {...this.state};
    for (let item of Sort) {
      item.isapply = false;
    }
    if (isApply == true) {
      Sort[i].isapply = false;
    } else {
      Sort[i].isapply = true;
    }
    let sortType = isAcc == true ? 'a' : 'd';
    this.setState({Sort: Sort, modalVisible: !this.state.modalVisible});
    this.props.handelSort(Sort[i].id, sortType);
  }
  render() {
    const {modalVisible} = this.state;
    return this.state.Sort.length > 0 ? (
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          this.setState({
            modalVisible: !this.state.modalVisible,
          });
        }}>
        {/* <UI.Div style={{flex: 1, backgroundColor: 'rgba(205, 130, 130, 0.7)'}}> */}
        {/* <TouchableNativeFeedback
            activeOpacity={1}
            onPress={() => {
              this.setState({
                modalVisible: false,
              });
            }}> */}
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {
            this.setState({
              modalVisible: false,
            });
          }}
          style={{flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.7)'}}>
          <UI.Div style={style.centeredView}>
            <UI.Div otl={20} otr={20} style={style.modalView}>
              <UI.Container>
                <UI.Flex column spaceb wrap width="100%">
                  <UI.Div style={style.borderBottom} mb={5} pl={10} pb={20}>
                    <UI.Text color="#7f7f7f" size={20}>
                      SORT BY
                    </UI.Text>
                  </UI.Div>
                  {this.state.Sort.map((item, i) => {
                    return (
                      <TouchableOpacity
                        style={{width: '100%'}}
                        key={i}
                        activeOpacity={0.8}
                        onPress={() => {
                          this.handelSort(i, item.isapply, item.isacc);
                        }}>
                        <UI.Flex spaceb width="100%" pl={10} pr={10} mb={10}>
                          <UI.Div>
                            <UI.Text color="#777" size={14} font={fonts.mm}>
                              {item.value}
                            </UI.Text>
                          </UI.Div>
                          <UI.Flex width={20} p={0}>
                            {item.isapply == true ? (
                              <Image source={images.Active} />
                            ) : (
                              <Image source={images.Deactive} />
                            )}
                          </UI.Flex>
                        </UI.Flex>
                      </TouchableOpacity>
                    );
                  })}
                </UI.Flex>
              </UI.Container>
            </UI.Div>
          </UI.Div>
        </TouchableOpacity>
        {/* </TouchableNativeFeedback> */}
        {/* </UI.Div> */}
      </Modal>
    ) : null;
  }
}
const style = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    backgroundColor: 'white',
    paddingTop: 15,
    width: '100%',
  },
  activeSort: {
    height: 30,
    width: 30,
    borderRadius: 5,
    backgroundColor: colors.lightblue,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  borderBottom: {
    borderBottomColor: '#bbb',
    borderBottomWidth: 1,
  },
});
