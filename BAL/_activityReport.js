import _Handeler from './ActiveReport/_Handler';
export default class bal_Home {
  constructor() {
    this._handeler = new _Handeler();
  }

  getActivityReport = async () => {
    let response = await this._handeler.getActivityReport();
    return response;
  };
  getPendingReceiveJobWorkersReport = async () => {
    let response = await this._handeler.getPendingReceiveJobWorkersReport();
    return response;
  };

  getPendingGoodsFactoryNextProcessReport = async () => {
    let response =
      await this._handeler.getPendingGoodsFactoryNextProcessReport();
    return response;
  };
}
