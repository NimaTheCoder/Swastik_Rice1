import _Handeler from './ProductDetail/_Handler'
export default class bal_Home {
    constructor() {
        this._handeler = new _Handeler();
    }
    productDetail = async (data) => {
        let response = await this._handeler.productDetail(data);
        return response;
    }
}