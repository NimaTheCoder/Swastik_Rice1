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
  savePacking = async values => {
    const datas = await Request(
      `${baseUrl}savepacking`,
      null,
      'POST',
      JSON.stringify(values),
    );
    return datas;
  };
  getPendingOrders = async data => {
    return await Request(
      `${baseUrl}GetPendingItemDetailsViewWise/${data?.view}/${data.partyId}`,
      null,
      'GET',
    );
  };

  getPackingDetails = async data => {
    return await Request(`${baseUrl}GetPackingDetails`, null, 'GET');
  };

  getPackingDetailsById = async data => {
    return await Request(
      `${baseUrl}GetEditPackingDetails/${data}`,
      null,
      'GET',
    );
  };

  packingDispatch = async values => {
    const data = await Request(
      `${baseUrl}CreateDispatchChallan/${values.packId}/${values.userid}`,
      null,
      'POST',
      null,
    );
    return data;
  };
}
