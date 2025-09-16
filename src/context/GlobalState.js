import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GlobalContext from './GlobalContext';
// import Tools from '../components/UI/Tools'
export default class GlobalState extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      //tools: React.createRef(),
      catalogueList: [],
      selectedCatalogueList: [],
    };
    // this.tools = React.createRef();
  }
  syncCart = async data => {
    try {
      await AsyncStorage.setItem('CART', JSON.stringify(data));
    } catch (Ex) {
      console.log(Ex);
    }
  };

  render() {
    return (
      <GlobalContext.Provider
        key={2}
        value={{
          // showLoader: () => {
          //     try {
          //         this.tools.current.showLoader();
          //     }
          //     catch (Ex) {
          //         //console.log(Ex);
          //         return false;
          //     }

          // },
          // hideLoader: () => {
          //     try {
          //         this.tools.current.hideLoader();
          //     }
          //     catch (Ex) {
          //         //console.log(Ex);
          //         return false;
          //     }
          // },
          // alert: (title, description, ok) => {
          //     this.tools.current.alert(title, description, ok);
          // },
          // confirm: (title, description, ok, cancel) => {
          //     this.tools.current.confirm(title, description, ok, cancel);
          // },
          // setTools: (ref) => {
          //     try {
          //         this.tools = ref;
          //     }
          //     catch (Ex) {
          //         //console.log(Ex);
          //         return false;
          //     }
          // },

          setCatalogueList: catalogueList => {
            this.setState({
              catalogueList: catalogueList,
            });
          },
          getCatalogueList: () => {
            return this.state.catalogueList;
          },
          getSelectedCatalogueList: () => {
            return this.state.selectedCatalogueList;
          },
          margeCart: async () => {
            try {
              let response = await AsyncStorage.getItem('CART');
              const data = JSON.parse(response);
              if (data != null && data != undefined) {
                if (data.length > 0) {
                  this.setState({
                    selectedCatalogueList: data,
                  });
                }
              } else {
                this.setState({
                  selectedCatalogueList: [],
                });
              }

              return true;
            } catch (Ex) {
              this.setState({
                selectedCatalogueList: [],
              });
              console.log(Ex);
              return false;
            }
          },
          addToCart: item => {
            try {
              let {selectedCatalogueList} = {...this.state};
              let {catalogueList} = {...this.state};

              const selectedCatalogeIndex = selectedCatalogueList.findIndex(
                x => x.productID === item.productID,
              );
              const catalogeIndex = catalogueList.findIndex(
                x => x.productID === item.productID,
              );

              if (selectedCatalogeIndex == -1) {
                item.isAdd = true;
                selectedCatalogueList.push(item);
              }
              if (catalogeIndex != -1) {
                catalogueList[catalogeIndex].isAdd = true;
              }

              this.setState({
                selectedCatalogueList: selectedCatalogueList,
                catalogueList: catalogueList,
              });
              this.syncCart(selectedCatalogueList);
              return true;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          removeFromCart: id => {
            try {
              let {selectedCatalogueList} = {...this.state};
              let {catalogueList} = {...this.state};

              const itemIndex = selectedCatalogueList.findIndex(
                x => x.productID === id,
              );
              selectedCatalogueList.splice(itemIndex, 1);

              const catalogueListitemIndex = catalogueList.findIndex(
                x => x.productID === id,
              );
              try {
                catalogueList[catalogueListitemIndex].isAdd = false;
              } catch (ex) {}
              this.setState({
                selectedCatalogueList: selectedCatalogueList,
                catalogueList: catalogueList,
              });
              this.syncCart(selectedCatalogueList);
              return true;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          updateCart: item => {
            try {
              let {selectedCatalogueList} = {...this.state};
              const selectedCatalogeIndex = selectedCatalogueList.findIndex(
                x => x.productID === item.productID,
              );
              let updatedItem = selectedCatalogueList[selectedCatalogeIndex];
              updatedItem.quantity = item.quantity;
              this.setState({
                selectedCatalogueList: selectedCatalogueList,
              });
              this.syncCart(selectedCatalogueList);
              return true;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          toggleCart: (id, isAdded) => {
            try {
              const {catalogueList} = {...this.state};
              const {selectedCatalogueList} = {...this.state};

              const itemIndex = catalogueList.findIndex(
                x => x.productID === id,
              );
              const item = catalogueList[itemIndex];

              if (isAdded === true) {
                const addingitemIndex = selectedCatalogueList.findIndex(
                  x => x.productID === id,
                );
                selectedCatalogueList.splice(addingitemIndex, 1);
              } else {
                item.quantity = [];
                item.isAdd = true;
                selectedCatalogueList.push(item);
              }
              catalogueList[itemIndex].isAdd = !isAdded;

              this.setState({
                catalogueList: catalogueList,
                selectedCatalogueList: selectedCatalogueList,
              });
              this.syncCart(selectedCatalogueList);
              return true;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          emptyCart: () => {
            try {
              const {catalogueList} = {...this.state};
              const {selectedCatalogueList} = {...this.state};

              for (let item of selectedCatalogueList) {
                const itemIndex = catalogueList.findIndex(
                  x => x.productID === item.productID,
                );
                if (itemIndex != -1) {
                  catalogueList[itemIndex].isAdd = false;
                }
              }

              this.setState({
                catalogueList: catalogueList,
                selectedCatalogueList: [],
              });
              this.syncCart([]);
              return true;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          getCartCount: () => {
            try {
              return this.state.selectedCatalogueList.length;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          getCatalogue: id => {
            try {
              const {catalogueList} = {...this.state};
              const itemIndex = catalogueList.findIndex(
                x => x.productID === id,
              );
              if (itemIndex != -1) {
                return catalogueList[itemIndex];
              } else {
                return false;
              }
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          async setUCRD(data) {
            console.log('data', data);
            try {
              await AsyncStorage.setItem('UCRD', JSON.stringify(data));
              return true;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          async getUCRD() {
            try {
              let response = await AsyncStorage.getItem('UCRD');
              const result = JSON.parse(response);
              return result;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          async clearUCRD() {
            try {
              await AsyncStorage.removeItem('UCRD');
              return true;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          async setUT(data) {
            try {
              await AsyncStorage.setItem('UT', JSON.stringify(data));
              return true;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          async getUT() {
            try {
              let response = await AsyncStorage.getItem('UT');
              const result = JSON.parse(response);
              return result;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
          async getWelcome() {
            try {
              let response = await AsyncStorage.getItem('Welcome');
              const result = JSON.parse(response);
              return result;
            } catch (Ex) {
              console.log(Ex);
              return false;
            }
          },
        }}>
        {/* <Tools ref={this.tools} /> */}
        {this.props.children}
      </GlobalContext.Provider>
    );
  }
}
