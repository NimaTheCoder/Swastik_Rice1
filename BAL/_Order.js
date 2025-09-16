import _Handeler from './Order/_Handler';
export default class bal_Home {
  constructor() {
    this._handeler = new _Handeler();
  }

  bookOrder = async data => {
    let result = await this._handeler.bookOrder(data);
    return result;
  };
  editOrder = async data => {
    let result = await this._handeler.editOrder(data);
    return result;
  };
  getProductSize = async id => {
    let result = await this._handeler.getProductSize(id);
    return result;
  };
  getAllOrders = async () => {
    let result = await this._handeler.getAllOrders();
    return result;
  };

  updateDesignImage = async data => {
    let result = await this._handeler.updateDesignImage(data);
    return result;
  };
}
