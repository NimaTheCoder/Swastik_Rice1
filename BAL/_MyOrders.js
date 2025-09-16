import _Handeler from './MyOrders/_Handler';
export default class bal_Home {
  constructor() {
    this._handeler = new _Handeler();
  }
  searchParty = async search => {
    let response = await this._handeler.searchParty(search);
    return response;
  };
  getOrders = async dta => {
    let response = await this._handeler.getOrders(dta);
    return response;
  };
  getOrderDetails = async id => {
    let data = await this._handeler.getOrderDetails(id);
    return data;
  };
  getOrderDetailsModal = async id => {
    let data = await this._handeler.getOrderDetailsModal(id);
    return data;
  };

  getOrderDetailsByProduct = async (productId, orderId) => {
    let data = await this._handeler.getOrderDetailsModal(productId, orderId);
    return data;
  };

  // cloneOrder = async id => {
  //   console.log('id', id);
  //   let data = await this._handeler.cloneOrder(id);
  //   return data;
  // };

  cloneOrder = async data => {
    console.log('Cloning Order with data:', data);
    let response = await this._handeler.cloneOrder(data);
    return response;
  };
  mergeOrder = async id => {
    console.log('id', id);
    let data = await this._handeler.mergeOrder(id);
    console.log('data', data);
    return data;
  };

  searchOrderNo = async search => {
    let response = await this._handeler.searchOrderNo(search);
    return response;
  };

  getPDFDetails = async id => {
    let response = await this._handeler.getPDFDetails(id);
    return response;
  };
}
