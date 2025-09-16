import {
  BASE_URL,
  BOOK_ORDER,
  PRODUCT_SIZE,
  STAGING_URL,
  EDIT_ORDER,
} from '@env';
import Request from '../Request';
import {baseUrl} from '../../baseurl';

export default class _Handler {
  bookOrder = async data => {
    const datas = await Request(
      `${baseUrl}${BOOK_ORDER}`,
      null,
      'POST',
      JSON.stringify(data),
    );
    return datas;
  };

  editOrder = async data => {
    const datas = await Request(
      `${baseUrl}${EDIT_ORDER}`,
      null,
      'POST',
      JSON.stringify(data),
    );
    return datas;
  };

  getAllOrders = async data => {
    const datas = await Request(`${baseUrl}AllDesign`, null, 'POST');
    return datas;
  };

  getProductSize = async data => {
    return await Request(
      `${baseUrl}${PRODUCT_SIZE}`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };
  updateDesignImage = async data => {
    return await Request(
      `${baseUrl}APIDesignImage/ApiProductImage`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };
}
