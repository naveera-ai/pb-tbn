import request from "request-promise-native";

const fetch = query => {
  const { requestCount, returnCount, obitType = null, photoFirst } = query;
  const options = {
    gzip: true,
    json: true
  };
  let obitTypeParam = "";
  if (obitType === "Paid") {
    obitTypeParam = "&obitType=7";
  } else if (obitType === "Free") {
    obitTypeParam = "&obitType=8";
  }
  return request({
    uri:
      `https://www.legacy.com/api/v1/affiliates/recentobituaries/3975?num=${requestCount}` +
      `${obitTypeParam}&photoFirst=${photoFirst}&random=true`,
    ...options
  }).then(content => {
    if (content.obituaries.length <= returnCount) return content.obituaries;
    return content.obituaries.slice(0, returnCount);
  });
};

const params = {
  requestCount: "number",
  returnCount: "number",
  obitType: "int",
  photoFirst: "string"
};

export default {
  fetch,
  params
};
