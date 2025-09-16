import React from 'react';
import {
  ScrollView,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import {fonts, colors} from '../components/Design';
import DateRangePicker from '../utility/DateRangePicker';
import {Date as DateUtility} from '../utility/Utility';
import Global from '../utility/Global';
import Item from '../components/DispatchChallans/Item';
import Tools from '../components/UI/Tools';
import _DispatchChallans from '../../BAL/_DispatchChallans';

import DispatchDetailsModal from '../components/DispatchChallans/DispatchDetailsModal';

export default class DispatchChallans extends Global {
  constructor(props) {
    super(props);
    this.action = new _DispatchChallans();
    this.toolsRef = React.createRef();
    this.state = {
      fromDate: DateUtility.revDate(
        DateUtility.getDateStringByDate(
          DateUtility.addDays(DateUtility.getToday(), -7),
          '-',
        ),
        '-',
        '-',
      ),
      toDate: DateUtility.revDate(
        DateUtility.getDateStringByDate(
          DateUtility.addDays(DateUtility.getToday(), 0),
          '-',
        ),
        '-',
        '-',
      ),

      dateRange: false,
      refreshing: false,
      modalVisible: false,
      data: [1],
      challanDetails: {},
    };
    this.hideModal = this.hideModal.bind(this);
    this.dispatchDetails = this.dispatchDetails.bind(this);
  }
  componentDidMount() {
    const focused = this.props.navigation.addListener('focus', async () => {
      // First update the state and call the API only after state is updated
      this.setState(
        {
          data: [],
          fromDate: DateUtility.revDate(
            DateUtility.getDateStringByDate(
              DateUtility.addDays(DateUtility.getToday(), -7),
              '-',
            ),
            '-',
            '-',
          ),
          toDate: DateUtility.revDate(
            DateUtility.getDateStringByDate(
              DateUtility.addDays(DateUtility.getToday(), 0),
              '-',
            ),
            '-',
            '-',
          ),
        },
        () => {
          // After state is updated, call _onRefresh
          this._onRefresh();
        },
      );
    });

    return () => {
      focused();
    };
  }

  async _onRefresh() {
    this.setState({
      refreshing: true,
      data: [],
    });
    let {fromDate} = {...this.state};
    let {toDate} = {...this.state};
    fromDate = DateUtility.revDate(fromDate, '-', '/');
    toDate = DateUtility.revDate(toDate, '-', '/');
    console.log('ss', {
      FromDate: fromDate,
      ToDate: toDate,
    });
    const response = await this.action.getAllChallan({
      FromDate: fromDate,
      ToDate: toDate,
    });
    if (response != false) {
      this.setState({
        data: response,
        refreshing: false,
      });
    } else {
      this.setState({
        refreshing: false,
        data: [],
      });
    }
  }

  hideModal() {
    this.setState({
      modalVisible: false,
    });
  }
  async dispatchDetails(id) {
    this.props.navigation.navigate('OrderDetailsViewer', {
      id: id,
      isMyOrder: false,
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
        carthide={true}
        title="Dispatch Challans"
        {...this.props}>
        <UI.Flex middle flex p={10}>
          <AntDesign name="calendar" size={25} color={colors.tute} />
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {
              this.setState({
                dateRange: true,
              });
            }}>
            <UI.Text style={style.dateBox}>
              {DateUtility.revDate(this.state.fromDate, '-', '/')} -{' '}
              {DateUtility.revDate(this.state.toDate, '-', '/')}
            </UI.Text>
          </TouchableOpacity>
        </UI.Flex>
        <ScrollView
          keyboardShouldPersistTaps="always"
          style={{minHeight: 100}}
          refreshControl={
            <RefreshControl
              refreshing={this.state.refreshing}
              onRefresh={this._onRefresh.bind(this)}
            />
          }>
          <UI.Div p={10}>
            {this.state.data.length > 0 ? (
              this.state.data.map((rcd, index) => {
                return (
                  <Item
                    key={index}
                    {...rcd}
                    dispatchDetails={this.dispatchDetails}
                  />
                );
              })
            ) : (
              <UI.Flex width="100%" center mt={70}>
                <UI.Text font={fonts.mm} color={colors.violet} size={15}>
                  No Challans found.
                </UI.Text>
              </UI.Flex>
            )}
          </UI.Div>
        </ScrollView>
        {this.state.modalVisible == true ? (
          <DispatchDetailsModal
            challanDetails={this.state.challanDetails}
            hideModal={this.hideModal}
            showModal={this.state.modalVisible}
          />
        ) : null}

        {this.state.dateRange == true ? (
          <DateRangePicker
            key={2}
            hide={() => {
              this.setState({
                dateRange: false,
              });
            }}
            initialRange={[this.state.fromDate, this.state.toDate]}
            onSuccess={(s, e) => {
              this.setState(
                {
                  fromDate: s,
                  toDate: e,
                },
                () => {
                  this._onRefresh();
                },
              );
            }}
          />
        ) : null}
      </_Layout>
    );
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
    textAlign: 'center',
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
  },
});
