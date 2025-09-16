import {BASE_URL, CATALOGUE_FILTER_POINTERS, STAGING_URL} from '@env';
import Request from '../Request';
import {baseUrl} from '../../baseurl';

export default class _Handler {
  getFilterPointers = async () => {
    return await Request(
      `${baseUrl}${CATALOGUE_FILTER_POINTERS}`,
      null,
      'POST',
      null,
    );
  };
}
