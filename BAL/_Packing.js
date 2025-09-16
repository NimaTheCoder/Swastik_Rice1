import _Handeler from './Packing/_Handler';
export default class bal_Home {
  constructor() {
    this._handeler = new _Handeler();
  }

  getPendingOrders = async data => {
    console.log('data----', data);
    let dataX = await this._handeler.getPendingOrders(data);
    return dataX;
  };

  savePacking = async values => {
    let dataX = await this._handeler.savePacking(values);
    return dataX;
  };

  getPackingDetails = async values => {
    console.log('values', values);
    let dataX = await this._handeler.getPackingDetails(values);
    return dataX;
  };

  getPackingDetailsById = async values => {
    let dataX = await this._handeler.getPackingDetailsById(values);
    return dataX;
  };
  packingDispatch = async values => {
    console.log('values', values);
    let dataX = await this._handeler.packingDispatch(values);
    return dataX;
  };
}
