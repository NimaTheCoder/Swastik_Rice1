import React from 'react';
import GlobalContext from '../context/GlobalContext';

export default class Global extends React.Component {
    static contextType = GlobalContext;
    constructor(props) {
        super(props)
    }
    // setTools(ref) {
    //     try {
    //         this.context.setTools(ref)
    //     }
    //     catch (ex) {
    //         //console.log(ex);
    //         return false;
    //     }
    // }
    // showLoader = () => {
    //     try {
    //         this.context.showLoader();
    //     }
    //     catch (ex) {
    //         //console.log(ex);
    //         return false;
    //     }
    // }
    // hideLoader = () => {
    //     try {
    //         this.context.hideLoader();
    //     }
    //     catch (ex) {
    //         //console.log(ex);
    //         return false;
    //     }
    // }
    // alert = (title, description, ok) => {
    //     try {
    //         this.context.alert(title, description, ok);
    //     }
    //     catch (ex) {
    //         console.log(ex);
    //         return false;
    //     }
    // }
    // confirm = (title, description, ok, cancel) => {
    //     try {
    //         this.context.confirm(title, description, ok, cancel);
    //     }
    //     catch (ex) {
    //         console.log(ex);
    //         return false;
    //     }
    // }
    margeCart=async()=>{
        try{
          await this.context.margeCart();
        }
        catch(ex){
            console.log(ex);
        }
    }
    addToCart = (item) => {
        try {
            return this.context.addToCart(item);
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    removeFromCart = (id) => {
        try {
            return this.context.removeFromCart(id);
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    updateCart = (item) => {
        try {
            return this.context.updateCart(item);
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    toggleCart = (id, isAdded) => {
        try {
            return this.context.toggleCart(id, isAdded);
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    emptyCart = () => {
        try {
            return this.context.emptyCart();
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    setCatalogueList = (catalogueList) => {
        try {
            return this.context.setCatalogueList(catalogueList);
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    getCatalogueList = () => {
        try {
            return this.context.getCatalogueList();
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    getSelectedCatalogueList = () => {
        try {
            return this.context.getSelectedCatalogueList();
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    getCartCount = () => {
        try {
            return this.context.getCartCount();
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    getCatalogue = (id) => {
        try {
            return this.context.getCatalogue(id);
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    setUCRD = async (data) => {
        try {
            return await this.context.setUCRD(data);
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    getUCRD = async () => {
        try {
            let data = await this.context.getUCRD();
            return data;
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    getWelcome = async () => {
        try {
            let data = await this.context.getWelcome();
            return data;
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    clearUCRD = async () => {
        try {
            return await this.context.clearUCRD();
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    setUT = async (data) => {
        try {
            return await this.context.setUT(data);
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
    getUT = async () => {
        try {
            let data = await this.context.getUT();
            return data;
        }
        catch (ex) {
            console.log(ex);
            return false;
        }
    }
}

