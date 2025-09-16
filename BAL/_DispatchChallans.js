import _Handeler from './DispatchChallans/_Handler'
export default class bal_Home {
    constructor() {
        this._handeler = new _Handeler();
    }
    getAllChallan = async (data) => {        
        let response=await this._handeler.getAllChallan(data);
        return response;
    }
    geChallanDetails = async (id) => {        
        let response=await this._handeler.geChallanDetails(id);
        return response;
    }
}