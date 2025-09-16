import React from 'react';
import {ScrollView, Alert, Modal, View, Text} from 'react-native';

import Global from '../utility/Global';
import * as Utility from '../utility/General';
import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import {fonts, colors} from '../components/Design';
import Tools from '../components/UI/Tools';
import CatalogueItem from '../components/MyOrders/CatalogueItem';
import _MyOrders from '../../BAL/_MyOrders';
import _DispatchChallans from '../../BAL/_DispatchChallans';
import {Date as DateUtility} from '../utility/Utility';
import Request from '../../BAL/Request';

export default class OrderDetailsViewer extends Global {
  constructor(props) {
    super(props);
    this.action = new _MyOrders();
    this.action2 = new _DispatchChallans();
    this.toolsRef = React.createRef();
    this.state = {
      OrderList: [],
      dispatchList: [],
      orderNo: null,
      orderDate: null,
      challanNo: null,
      challanDate: null,
      biltyNo: null,
      salesInvoiceNo: null,
      transporterName: null,
      noofCarton: null,
      modalVisible: false,
    };
    this.handleEdit = this.handleEdit.bind(this);
  }

  componentDidMount() {
    this.toolsRef.showLoader();
    this._focused = this.props.navigation.addListener('focus', async () => {
      this.toolsRef.showLoader();
      if (this.props.route.params.isMyOrder == true) {
        const {orderNo} = {...this.props.route.params};

        if (orderNo != undefined) {
          let response = await this.action.getOrderDetailsModal(orderNo);
          console.log('response', response);
          // let result = [];
          // let lastItem = null;
          // let orno = null;
          // let ordate = null;
          // let itm = {};
          // response?.forEach((item, index) => {
          //   console.log('item', item);

          //   if (lastItem != item.designNo || lastItem == null) {
          //     if (Object.keys(itm).length != 0) {
          //       result.push(itm);
          //     }
          //     itm = {};
          //     itm.designNo = item.designNo;
          //     itm.designName = item.designName;
          //     itm.masterImage =
          //       item.smallThumbnail != null
          //         ? 'https://garmentmantra.goldenbuzz.in/' + item.smallThumbnail
          //         : null;
          //     itm.sizes = [];
          //     itm.quantity = [];
          //     itm.productID = item.productID;
          //     itm.orderNo = item.orderNo;
          //     itm.sizes.push(item.size);
          //     itm.quantity.push(item.orderedQty);
          //     lastItem = item.designNo;
          this.setState({
            OrderList: response.products,
            orderNo: response.soId,
            orderDate: response.expectedDate,
          });
          //     ordate = item.orderDate;
          //   } else {
          //     itm.sizes.push(item.size);
          //     itm.quantity.push(item.orderedQty);
          //     lastItem = item.designNo;
          //   }
          // });
          if (Object.keys(itm).length != 0) {
            result.push(itm);
          }
        }
      } else {
        const {id} = {...this.props.route.params};
        const response = await this.action2.geChallanDetails(id);
        let result = [];
        let lastItem = null;
        orderNo = null;
        orderDate = null;
        challanNo = null;
        challanDate = null;
        biltyNo = null;
        salesInvoiceNo = null;
        transporterName = null;
        noofCarton = null;
        let itm = {};
        response.forEach((item, index) => {
          if (lastItem != item.designNo || lastItem == null) {
            if (Object.keys(itm).length != 0) {
              result.push(itm);
            }
            itm = {};
            itm.designNo = item.designNo;
            itm.masterImage =
              item.smallThumbnail != null
                ? 'https://garmentmantra.goldenbuzz.in/' + item.smallThumbnail
                : null;
            itm.sizes = [];
            itm.quantity = [];
            itm.designName = item.designName;
            itm.sizes.push(item.size);
            itm.quantity.push(item.dispatchQuantity);
            lastItem = item.designNo;
            orderNo = item.orderNo;
            orderDate = item.orderDate;
            challanNo = item.challanNo;
            challanDate = item.challanDate;
            biltyNo = item.biltyNo;
            salesInvoiceNo = item.salesInvoiceNo;
            transporterName = item.transporterName;
            noofCarton = noofCarton;
          } else {
            itm.sizes.push(item.size);
            itm.quantity.push(item.dispatchQuantity);
            lastItem = item.designNo;
          }
        });
        if (Object.keys(itm).length != 0) {
          result.push(itm);
        }
        this.setState({
          dispatchList: result,
          orderNo: orderNo,
          orderDate: orderDate,
          challanNo: challanNo,
          challanDate: challanDate,
          biltyNo: biltyNo,
          salesInvoiceNo: salesInvoiceNo,
          transporterName: transporterName,
          noofCarton: noofCarton,
        });
      }

      this.toolsRef.hideLoader();
    });
    this._blur = this.props.navigation.addListener('blur', async () => {
      this.setState({
        OrderList: [],
      });
    });
    this.toolsRef.hideLoader();
  }
  componentWillUnmount() {
    this._focused();
    this._blur();
  }

  handleEdit = async (productId, orderNo) => {
    this.setState({
      modalVisible: true,
    });
    let response = await Request(
      `https://api.garmentsmantra.com/api/getsalesordersByProductId/${orderNo}/${productId}`,
      null,
      'POST',
      null,
    );
  };

  render() {
    return (
      <>
        <_Layout
          carthide={true}
          tools={
            <Tools
              ref={ref => {
                this.toolsRef = ref;
              }}
            />
          }
          title="Order Details"
          {...this.props}>
          <UI.Div mt={20}>
            {this.props.route.params.isMyOrder == true ? (
              <UI.Text
                lineh={20}
                font={fonts.mm}
                size={12}
                pl={15}
                mt={10}
                mb={10}
                color="#777">
                <UI.Text bold>Order No.:</UI.Text>{' '}
                {this.state.orderNo != null ? this.state.orderNo : ''} {'  '}
                <UI.Text bold> Order Date:</UI.Text>{' '}
                {this.state.orderDate != null
                  ? DateUtility.YYMMtoDDMM(
                      DateUtility.ConverDate(this.state.orderDate),
                    )
                  : ''}
              </UI.Text>
            ) : (
              <UI.Text
                lineh={20}
                pl={15}
                pr={15}
                font={fonts.mm}
                size={12}
                mb={20}
                color="#777">
                <UI.Text bold>Order No.:</UI.Text> {this.state.orderNo} {'  '}
                <UI.Text bold>Order Date:</UI.Text>{' '}
                {DateUtility.YYMMtoDDMM(
                  DateUtility.ConverDate(this.state.orderDate),
                )}{' '}
                {'\n'}
                <UI.Text bold>Challan No.:</UI.Text> {this.state.challanNo}{' '}
                {'  '}
                <UI.Text bold>Challan Date:</UI.Text>{' '}
                {DateUtility.YYMMtoDDMM(
                  DateUtility.ConverDate(this.state.challanDate),
                )}{' '}
                {'\n'}
                <UI.Text bold>Bilty No:</UI.Text> {this.state.biltyNo}
                <UI.Text bold>Number of Carton:</UI.Text>{' '}
                {this.state.noofCarton} {'\n'}
                <UI.Text bold>Sales Invoice No:</UI.Text>{' '}
                {this.state.salesInvoiceNo} {'\n'}
                <UI.Text bold>Transporter Name:</UI.Text>{' '}
                {this.state.transporterName} {'\n'}
              </UI.Text>
            )}
          </UI.Div>
          {this.props.route.params.isMyOrder == true ? (
            this.state.OrderList.length != 0 ? (
              <ScrollView key={1} keyboardShouldPersistTaps="always">
                <UI.Container p={15} pt={0}>
                  {this.state.OrderList.map((item, i) => {
                    console.log('item', item);
                    return (
                      <CatalogueItem
                        key={i}
                        {...item}
                        handleEdit={this.handleEdit}
                      />
                    );
                  })}
                </UI.Container>
              </ScrollView>
            ) : null
          ) : this.state.dispatchList.length != 0 ? (
            <ScrollView key={1} keyboardShouldPersistTaps="always">
              <UI.Container p={15} pt={0}>
                {this.state.dispatchList.map((item, i) => {
                  return (
                    <CatalogueItem
                      key={i}
                      item={item}
                      handleEdit={this.handleEdit}
                    />
                  );
                })}
              </UI.Container>
            </ScrollView>
          ) : null}
        </_Layout>

        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modalVisible}
          onRequestClose={() =>
            this.setState({
              modalVisible: false,
            })
          }>
          <View style={{backgroundColor: '#000'}}>
            <Text>werhjrgthj</Text>
          </View>
        </Modal>
      </>
    );
  }
}
