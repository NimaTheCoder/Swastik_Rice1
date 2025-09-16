import {CHECK_DATA, STAGING_URL} from '@env';
import Request from '../Request';
import {baseUrl} from '../../baseurl';

export default class _Handler {
  getCheckedData = async id => {
    return await Request(
      `${baseUrl}${CHECK_DATA}/${Number(id)}`,
      null,
      'GET',
      null,
    );
  };

  getColorData = async id => {
    console.log('id', id);
    return await Request(
      `${baseUrl}getNumColors/${id}`,
      null,
      'POST',
      null,
    );
  };
}
