import _Handeler from './Scan/_Handler';
export default class bal_Home {
  constructor() {
    this._handeler = new _Handeler();
  }
  getCheckedData = async data => {
    let response = await this._handeler.getCheckedData(data);
    console.log('response', response);
    return response;
  };

  getColorData = async data => {
    let response = await this._handeler.getColorData(data);
    console.log('response', response);
    return response;
  };
}
