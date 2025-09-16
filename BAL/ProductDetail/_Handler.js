import {
  BASE_URL,
  CREATE_PARTY,
  SEARCH_CITY,
  SEARCH_PARTY,
  STAGING_URL,
} from '@env';
import Request from '../Request';
import {baseUrl} from '../../baseurl';

export default class _Handler {
  productDetail = async data => {
    return await Request(
      `${baseUrl}${PRODUCT_DETAILS}`,
      null,
      'GET',
      JSON.stringify(data),
    );
  };
}
