import {
  BASE_URL,
  CREATE_PARTY,
  SEARCH_CITY,
  SEARCH_PARTY,
  SEARCH_CUSTOMERTYPE,
  SEARCH_PARENTPARTY,
  STAGING_URL,
  SEARCH_PRODUCT,
  ADD_CITY
} from '@env';
import Request from '../Request';
import {baseUrl} from '../../baseurl';

export default class _Handler {
  createParty = async data => {
    return await Request(
      `${baseUrl}${CREATE_PARTY}`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };

  createCity = async data => {
    return await Request(
      `${baseUrl}${ADD_CITY}`,
      null,
      'POST',
      JSON.stringify(data),
    );
  };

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

  // searchSeasonName = async search => {
  //   // console.log(
  //   //   `searchParty =>https://gm-api-staging.goldenbuzz.in/api/${SEARCH_PARTY}/${search}`,
  //   // );
  //   return await Request(
  //     `${baseUrl}${getseason}`,
  //     null,
  //     'GET',
  //     null,
  //   );
  // };

  getAllSeasons = async () => {
    return await Request(
      `${baseUrl}/getseason`, 
      null,
      'GET',
      null,
    );
  };

  getAllFairs = async () => {
    return await Request(`${baseUrl}/getfair`, null, 'GET', null);
  };

  getAllStates = async () => {
    return await Request(`${baseUrl}/getstate`, null, 'GET', null);
  };

  searchProduct = async search => {
    console.log('search', `${baseUrl}GetDesignsForQR?text=${search}`);
    return await Request(
      `${baseUrl}GetDesignsForQR?text=${search}`,
      null,
      'GET',
      null,
    );
  };
  searchCity = async search => {
    return await Request(
      `${baseUrl}${SEARCH_CITY}/${search}`,
      null,
      'POST',
      null,
    );
  };

  searchCustomerType = async search => {
    return await Request(
      `${baseUrl}${SEARCH_CUSTOMERTYPE}/${search}`,
      null,
      'POST',
      null,
    );
  };

  searchParentParty = async search => {
    return await Request(`${baseUrl}${SEARCH_PARENTPARTY}`, null, 'POST', null);
  };
}
