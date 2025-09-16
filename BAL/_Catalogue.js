import _Handeler from './Catalogue/_Handler';
export default class bal_Home {
  constructor() {
    this._handeler = new _Handeler();
  }
  getCatalogueList = async data => {
    let response = await this._handeler.getCatalogueList(data);
    return response;
  };
  getShareCatalogueList = async () => {
    let data = await this._handeler.getShareCatalogueList();
    return data;
  };
  getShareCataloguePDF = async id => {
    let data = await this._handeler.getShareCataloguePDF(id);
    return data;
  };
}
