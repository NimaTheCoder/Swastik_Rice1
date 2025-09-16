import _Handeler from './Login/_Handler';
export default class bal_Login {
  constructor() {
    this._handeler = new _Handeler();
  }
  loginRequest = async data => {
    if (data != null) {
      const response = await this._handeler.loginRequest(data);
      return response;
    }
    return false;
  };
  forgotPassword = async data => {
    const response = await this._handeler.forgotPassword(data);
    return response;
  };

  allCartProsses = async data => {
    const response = await this._handeler.allCartProsses(data);
    return response;
  };

  submitError = async data => {
    const response = await this._handeler.submitError(data);
    return response;
  };
}
