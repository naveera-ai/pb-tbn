import { CONTENT_BASE, TBT_API_BASE, WEATHER_DEFAULT_COUNTY } from "fusion:environment";
import request from "request-promise-native";

const schemaName = "weather";

const fetch = query => {
  const county = query.county || WEATHER_DEFAULT_COUNTY;
  const apiBaseURL =  TBT_API_BASE || "https://api.tampabay.com/svc";
  const requestUri = `${apiBaseURL}/weather/currentconditions?county=${county}`;
  const options = {
    gzip: true,
    json: true
  };
  return request({
    uri: requestUri,
    ...options
  }).then(content => {
    return content;
  });
};

const transform = data => {
  return data.properties || {};
};

export default {
  fetch,
  params: {
    county: "text"
  },
  transform,
  schemaName
};
