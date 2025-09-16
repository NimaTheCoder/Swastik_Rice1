import {
  BASE_URL,
  GET_CATALOGUE_LIST,
  SHARE_CATALOGUE,
  CATALOGUE_SHARE,
  STAGING_URL,
} from '@env';

import Request from '../Request';
import {baseUrl} from '../../baseurl';
export default class _Handler {
  getCatalogueList = async data => {
    return await Request(
      `${baseUrl}${GET_CATALOGUE_LIST}`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };
  getShareCatalogueList = async () => {
    return await Request(
      `${baseUrl}${SHARE_CATALOGUE}`,
      null,
      'POST',
      null,
    );
  };
  getShareCataloguePDF = async id => {
    return await Request(
      `${baseUrl}${CATALOGUE_SHARE}/${id}`,
      null,
      'POST',
      null,
    );
  };
}
