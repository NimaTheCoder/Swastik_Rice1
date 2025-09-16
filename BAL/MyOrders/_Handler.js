import {
  BASE_URL,
  SALES_ORDER,
  SALES_ORDER_DETAILS,
  SALES_ORDER_VIEW,
  SALES_ORDER_PRODUCTVIEW,
  STAGING_URL,
  CLONE_ORDER,
  MERGE_ORDERNO,
  SALES_ORDER_PDF,
} from '@env';
import Request from '../Request';
import {baseUrl} from '../../baseurl';

export default class _Handler {
  searchParty = async search => {
    // console.log(
    //   `searchParty =>https://gm-api-staging.goldenbuzz.in/api/${SEARCH_PARTY}/${search}`,
    // );
    return await Request(
      `${baseUrl}${SEARCH_PARTY}/${search}`,
      null,
      'POST',
      null,
    );
  };

  getOrders = async data => {
    console.log('data ->', data);
    return await Request(
      `${baseUrl}${SALES_ORDER}`,
      null,
      'POST',
      JSON.stringify(data.body),
    );
  };
  getOrderDetails = async id => {
    return await Request(
      `${baseUrl}${SALES_ORDER_DETAILS}/${id}`,
      null,
      'POST',
      null,
    );
  };
  getOrderDetailsModal = async id => {
    console.log('id', id);
    return await Request(
      `${baseUrl}${SALES_ORDER_VIEW}/${id}`,
      null,
      'POST',
      null,
    );
  };

  getOrderDetailsByProduct = async (productId, orderId) => {
    return await Request(
      `${baseUrl}${SALES_ORDER_PRODUCTVIEW}/${productId}/${orderId}`,
      null,
      'POST',
      null,
    );
  };

  // cloneOrder = async data => {
  //   return await Request(
  //     `${baseUrl}${CLONE_ORDER}`,
  //     null,
  //     'POST',
  //     JSON.stringify(data),
  //   );
  // };

  cloneOrder = async data => {
    return await Request(
      `${baseUrl}${CLONE_ORDER}`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };

  mergeOrder = async data => {
    return await Request(
      `${baseUrl}${MERGE_ORDERNO}`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };

  searchOrderNo = async search => {
    console.log('search', typeof search);
    return await Request(
      `${baseUrl}getsalesorderno?orderNo=${search}`,
      null,
      'GET',
      null,
    );
  };

  getPDFDetails = async id => {
    console.log('search', id);
    return await Request(
      `${baseUrl}${SALES_ORDER_PDF}/${id}`,
      null,
      'POST',
      null,
    );
  };
}
