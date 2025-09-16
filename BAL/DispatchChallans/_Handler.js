import {
  BASE_URL,
  DISPATCH_CHALLANS,
  DISPATCH_CHALLAN_DETAILS,
  STAGING_URL,
} from '@env';
import Request from '../Request';
import {baseUrl} from '../../baseurl';

export default class _Handler {
  getAllChallan = async data => {
    return await Request(
      `${baseUrl}${DISPATCH_CHALLANS}`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };
  geChallanDetails = async id => {
    return await Request(
      `${baseUrl}${DISPATCH_CHALLAN_DETAILS}/${id}`,
      null,
      'POST',
      null,
    );
  };
}
