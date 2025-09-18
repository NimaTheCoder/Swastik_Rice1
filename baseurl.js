// export const baseUrl = {
//   // use for live
//   // liveUrl: `https://api.garmentsmantra.com/api/`,
//   // stageUrl: `https://gm-api-staging.goldenbuzz.in/api/`,

//   //use for staging
//   stageUrl: `https://api.garmentsmantra.com/api/`,
//   liveUrl: `https://gm-api-staging.goldenbuzz.in/api/`,
// };

// export const viewDom = {
//   liveUrl: `https://garmentsmantra.com`,
//   stageUrl: `https://gm.goldenbuzz.in`,
// };

// // export const stageUrl =
// // # STAGING_URL= https://api.garmentsmantra.com/api/
// //  https://api.garmentsmantra.com/api/


const status = false; // true = live, false = staging

export const baseUrl = status
  ? 'https://api.garmentsmantra.com/api/' // live URL
  : 'https://gm-api-staging.goldenbuzz.in/api/'; // staging URL

export const viewDom = {
  liveUrl: `https://garmentsmantra.com`,
  stageUrl: `https://gm.goldenbuzz.in`,
};

// export const stageUrl =
// # STAGING_URL= https://api.garmentsmantra.com/api/
//  https://api.garmentsmantra.com/api/