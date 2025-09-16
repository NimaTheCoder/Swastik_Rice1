import {
  BASE_URL,
  USERS_LOGIN,
  FORGOT_PASSWORD,
  BOOK_ORDER,
  STAGING_URL,
} from '@env';
import Request from '../Request';
import {baseUrl} from '../../baseurl';

export default class _Handler {
  loginRequest = async data => {
    console.log(`api -${baseUrl}login`);
    return await Request(
      `${baseUrl}login`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };
  forgotPassword = async data => {
    return await Request(
      `${baseUrl}${FORGOT_PASSWORD}`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };
  allCartProsses = async data => {
    return await Request(
      `${baseUrl}${BOOK_ORDER}`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };

  submitError = async data => {
    return await Request(
      `${baseUrl}exception`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };
}
