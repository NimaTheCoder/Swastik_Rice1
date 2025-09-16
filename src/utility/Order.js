import _Order from '../../BAL/_Order';
export const bookNewOrder = async (
  partyID,
  userID,
  catalogueList,
  expDate,
  remarks,
) => {
  console.log(
    'first->>>>>>>>>xxxx>>>>>>>>>>>>',
    partyID,
    userID,
    catalogueList,
    expDate,
    remarks,
  );
  try {
    let request = {
      partyID: partyID,
      expectedDate: expDate,
      userID: userID,
      products: [],
      Remarks: remarks,
    };
    for (let item of catalogueList) {
      //console.log(item)
      let product = {
        productID: item.productID,
        designNo: item.designNo,
        sizeandQties: [],
      };

      let quantity = null;
      if (
        item.quantity != null &&
        item.quantity != undefined &&
        item.quantity != ''
      ) {
        quantity = item.quantity;
      } else {
        quantity = [];
      }
      for (let dt of item.sizeIDs) {
        let index = item.sizeIDs.findIndex(a => a === dt);
        let itemQt = null;
        if (index != -1) {
          itemQt = quantity[index] == undefined ? null : quantity[index];

          let QUT = {
            sizeID: null,
            size: item.sizes[index],
            Color: item.colors[index],
            quantity: itemQt,
            Colorid: null,
            Rate: null,
          };
          product.sizeandQties.push(QUT);
        }
      }
      request.products.push(product);
    }
    console.log('request--x-x-x-x-x', request);

    let req = await new _Order().bookOrder(request);
    if (req != false) {
      return req;
    } else {
      return false;
    }
  } catch (ex) {
    console.log(ex);
    return false;
  }
};
