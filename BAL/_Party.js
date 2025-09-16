import _Handeler from './Party/_Handler'
export default class bal_Home {
  constructor() {
    this._handeler = new _Handeler();
  }
  createParty = async data => {
    let response = await this._handeler.createParty(data);
    return response;
  };

  createCity = async data => {
    let response = await this._handeler.createCity(data);
    return response;
  };

  searchParty = async search => {
    let response = await this._handeler.searchParty(search);
    return response;
  };
  //   searchSeasonName = async search => {
  //     let response = await this._handeler.searchSeasonName(search);
  //     return response;
  //   };

  getAllSeasons = async () => {
    let response = await this._handeler.getAllSeasons();
    return response;
  };

  getAllFairs = async () => {
    let response = await this._handeler.getAllFairs();
    return response;
  };

  getAllStates = async () => {
    let response = await this._handeler.getAllStates();
    return response;
  };

  searchProduct = async search => {
    let response = await this._handeler.searchProduct(search);
    return response;
  };
  searchCity = async search => {
    let response = await this._handeler.searchCity(search);
    return response;
  };
  searchCustomerType = async search => {
    let response = await this._handeler.searchCustomerType(search);
    return response;
  };
  searchParentParty = async search => {
    let response = await this._handeler.searchParentParty(search);
    return response;
  };
}