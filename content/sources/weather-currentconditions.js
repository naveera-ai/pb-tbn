import { TBT_API_BASE, WEATHER_DEFAULT_COUNTY } from "fusion:environment";
import axios from "axios";

const schemaName = "weather";

const fetch = (query) => {
  const county = query.county || WEATHER_DEFAULT_COUNTY;
  const apiBaseURL = TBT_API_BASE || "https://api.tampabay.com/svc";
  const requestUri = `${apiBaseURL}/weather/currentconditions?county=${county}`;
  return axios
    .get(requestUri, { responseType: "json" })
    .then((response) => response.data);
};

const transform = (data) => {
  return data.properties || {};
};

export default {
  fetch,
  params: {
    county: "text",
  },
  transform,
  schemaName,
};
