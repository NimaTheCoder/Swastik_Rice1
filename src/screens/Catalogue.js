import React from 'react';
import {RefreshControl, ScrollView, Alert, FlatList} from 'react-native';
import Global from '../utility/Global';
import _Layout from '../components/_Layout';
import * as UI from '../components/UI/UI';
import {fonts, colors} from '../components/Design';
import Sort from '../components/Catalogue/SortCatalogue';
import _Catalogue from '../../BAL/_Catalogue';
import CatalogueItem from '../components/Catalogue/CatalogueItem';
import Tools from '../components/UI/Tools';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

export default class Catalogue extends Global {
  constructor(props) {
    super(props);
    this.action = new _Catalogue();
    this.Sort = React.createRef();
    this.toolsRef = React.createRef();
    this.state = {
      filterApply: false,
      sortApply: false,
      sortBy: -1,
      sortType: 'a',
      cartCount: 0,
      catalogList: [],
      selectedCatalogeList: [],
      filterList: [],
      searchText: '',
      refreshing: true,
      priceList: null,
      subAttr: null,
    };
    this.catalogueDetails = this.catalogueDetails.bind(this);
    this._toggleCart = this._toggleCart.bind(this);
    this._onRefresh = this._onRefresh.bind(this);
    this.handelSort = this.handelSort.bind(this);
    this.showSort = this.showSort.bind(this);
    this.searchCatalogue = this.searchCatalogue.bind(this);
  }

  handelSort(sortItem, type, returnDate = false, data) {
    let catalogList = returnDate == true ? data : this.state.catalogList;
    sortItem = returnDate == true ? this.state.sortBy : sortItem;
    type = returnDate == true ? this.state.sortType : type;

    let isSorted = true;
    if (sortItem == 1) {
      if (type == 'a')
        catalogList.sort((a, b) =>
          a.name > b.name ? 1 : b.name > a.name ? -1 : 0,
        );
      else
        catalogList.sort((a, b) =>
          a.name > b.name ? -1 : b.name > a.name ? 1 : 0,
        );
    } else if (sortItem == 2) {
      if (type == 'a')
        catalogList.sort((a, b) =>
          a.mrp > b.mrp ? 1 : b.mrp > a.mrp ? -1 : 0,
        );
      else
        catalogList.sort((a, b) =>
          a.mrp > b.mrp ? -1 : b.mrp > a.mrp ? 1 : 0,
        );
    } else if (sortItem == 3) {
      if (type == 'a')
        catalogList.sort((a, b) =>
          a.wsp > b.wsp ? 1 : b.wsp > a.wsp ? -1 : 0,
        );
      else
        catalogList.sort((a, b) =>
          a.wsp > b.wsp ? -1 : b.wsp > a.wsp ? 1 : 0,
        );
    } else {
      // if (type == 'a')
      //     catalogList.sort((a, b) => (a.name > b.name) ? 1 : ((b.name > a.name) ? -1 : 0));
      // else
      //     catalogList.sort((a, b) => (a.name > b.name) ? -1 : ((b.name > a.name) ? 1 : 0));

      isSorted = false;
      sortItem = -1;
    }
    if (returnDate == true) {
      return catalogList;
    }
    this.setState({
      catalogList: catalogList,
      sortApply: isSorted,
      sortBy: sortItem,
      sortType: type,
    });
    //console.log(typename)
  }
  async componentDidMount() {
    this.toolsRef.showLoader();
    this.allCatalog(null, null, true);
    //console.log("un001");
    this._focused = this.props.navigation.addListener('focus', () => {
      // console.log(this.props.route.params)
      // console.log(this.state.priceList)
      // console.log(this.props.route.params)
      // console.log("Cateloge Page Focus")
      // console.log(this.state.subAttr)
      if (this.props.route.params != undefined) {
        const priceList =
          this.props.route.params.priceList == ''
            ? null
            : this.props.route.params.priceList;
        const subAttrList =
          this.props.route.params.subAttrList == ''
            ? null
            : this.props.route.params.subAttrList;

        if (
          priceList != this.state.priceList ||
          subAttrList != this.state.subAttr
        ) {
          let isUpdate = false;
          if (priceList != null || subAttrList != null) {
            this.allCatalog(priceList, subAttrList, false);
          } else {
            this.allCatalog(null, null, true);
          }
        }
      }
      let cartCount = this.getCartCount();
      this.setState({
        cartCount: cartCount,
      });
    });
    this._blur = this.props.navigation.addListener('blur', () => {
      try {
        clearTimeout(timeOut30);
        // navigation.reset({
        //   index: 0,
        //   routes: null,
        // });
      } catch (ex) {}
    });
    this.toolsRef.hideLoader();
  }
  componentWillUnmount() {
    this._focused();
    this._blur();
  }
  searchCatalogue(search, direct, filterData) {
    if (direct == undefined) {
      if (search != '') {
        let {filterList} = {...this.state};
        let data = filterList.filter(item => {
          try {
            return (
              item.name.toLowerCase().includes(search.toLowerCase()) ||
              item.designNo.toLowerCase().includes(search.toLowerCase())
            );
          } catch (ex) {
            return false;
          }
        });
        data = this.handelSort('', '', true, data);
        this.setState({
          catalogList: data,
          searchText: search,
        });
      } else {
        let {filterList} = {...this.state};
        filterList = this.handelSort('', '', true, filterList);
        this.setState({
          catalogList: filterList,
          searchText: '',
        });
      }
    } else {
      const {searchText} = {...this.state};
      let data = filterData.filter(item => {
        try {
          return (
            item.name.toLowerCase().includes(searchText.toLowerCase()) ||
            item.designNo.toLowerCase().includes(searchText.toLowerCase())
          );
        } catch (ex) {
          return [];
        }
      });
      return data;
    }
  }

  async allCatalog(priceList, subAttr, updated) {
    if (updated != true) {
      priceList = priceList != null ? priceList : this.state.priceList;
      subAttr = subAttr != null ? subAttr : this.state.subAttr;
    }

    let filterApply = false;
    if (subAttr != null || priceList != null) {
      filterApply = true;
    }

    timeOut30 = setTimeout(() => {
      Alert.alert('', 'Please try again later');
    }, 30000);
    this.setState({
      refreshing: true,
      catalogList: [],
    });
    this.action
      .getCatalogueList({SubAttributeList: subAttr, PriceList: priceList})
      .then(async response => {
        if (response != false) {
          // console.log(response)
          let selectedCatalogeList = this.getSelectedCatalogueList();
          for (let item of selectedCatalogeList) {
            let itemIndex = response.findIndex(
              x => x.productID === item.productID,
            );
            if (itemIndex != -1) {
              response[itemIndex].isAdd = true;
            }
          }
          this.setCatalogueList(response);
          const filterList = [...response];
          response = this.searchCatalogue(null, true, response);
          response = this.handelSort('', '', true, response);
          clearTimeout(timeOut30);
          this.setState({
            catalogList: response,
            filterList: filterList,
            selectedCatalogeList: selectedCatalogeList,
            cartCount: selectedCatalogeList.length,
            refreshing: false,
            priceList: priceList,
            subAttr: subAttr,
            filterApply: filterApply,
          });
        }
      });
  }

  catalogueDetails(catID) {
    const selectedCatalogeList = this.getSelectedCatalogueList();
    let itemIndex = selectedCatalogeList.findIndex(x => x.productID === catID);
    let item = '';
    if (itemIndex != -1) {
      item = selectedCatalogeList[itemIndex];
    } else {
      const catalogList = this.getCatalogueList();
      itemIndex = catalogList.findIndex(x => x.productID === catID);
      item = catalogList[itemIndex];
      item.quantity = [];
      item.new = true;
    }
    this.props.navigation.navigate('CatalogueDetails', {productDetails: item});
  }
  _toggleCart(id, isAdded) {
    console.log('id ,isAdded', id, isAdded);
    const response = this.toggleCart(id, isAdded);
    console.log('response', response);
    if (response == true) {
      let catalogList = this.getCatalogueList();
      const selectedCatalogeList = this.getSelectedCatalogueList();
      catalogList = this.searchCatalogue(null, true, catalogList);
      catalogList = this.handelSort('', '', true, catalogList);
      console.log('catalogList', catalogList);
      this.setState({
        catalogList: catalogList,
        selectedCatalogeList: selectedCatalogeList,
        cartCount: selectedCatalogeList.length,
      });
    }
  }
  showSort() {
    this.Sort.current.showActionSheet();
  }
  _onRefresh() {
    this.allCatalog(null, null, false);
  }

  render() {
    return (
      <_Layout
        tools={
          <Tools
            ref={ref => {
              this.toolsRef = ref;
            }}
          />
        }
        footer={false}
        filterApply={this.state.filterApply}
        sortApply={this.state.sortApply}
        searchCatalogue={this.searchCatalogue}
        sort={this.showSort}
        refreshCatalogue={this._onRefresh}
        cartCount={this.state.cartCount}
        {...this.props}>
        <FlatList
          data={this.state.catalogList}
          renderItem={({item}) => (
            <CatalogueItem
              key={item.productID} // Assuming productID is unique
              toggleCart={this._toggleCart}
              catalogueDetails={this.catalogueDetails}
              {...item}
            />
          )}
          keyExtractor={item => item.productID.toString()} // Assuming productID is a number
          refreshControl={
            <RefreshControl
              refreshing={this.state.refreshing}
              onRefresh={this._onRefresh.bind(this)}
            />
          }
          ListEmptyComponent={() => (
            <UI.Flex width="100%" center mt={170}>
              <UI.Text font={fonts.mm} color={colors.violet} size={17}>
                No designs found.
              </UI.Text>
            </UI.Flex>
          )}
          numColumns={2}
        />
        <Sort ref={this.Sort} handelSort={this.handelSort} />
      </_Layout>
    );
  }
}
