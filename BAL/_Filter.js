import _Handeler from './Filter/_Handler'
export default class bal_Home {
    constructor() {
        this._handeler = new _Handeler();
    }
    getFilterPointers = async () => {
        let data=await this._handeler.getFilterPointers();
       return data;
    }
}