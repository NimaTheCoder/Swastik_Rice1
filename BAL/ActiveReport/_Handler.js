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
  getActivityReport = async search => {
    return await Request(
      `${baseUrl}GetActivityReportdata`,
      null,
      'GET',
      null,
    );
  };
  getPendingReceiveJobWorkersReport = async search => {
    return await Request(
      `${baseUrl}GetPendingReceiveFromJW`,
      null,
      'GET',
      null,
    );
  };

  getPendingGoodsFactoryNextProcessReport = async search => {
    return await Request(
      `${baseUrl}GetPendingGoodsInFactory`,
      null,
      'GET',
      null,
    );
  };
}
