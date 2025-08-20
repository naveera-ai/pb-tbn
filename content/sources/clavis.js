const CLAVIS_BASE =
  "https://clavis-tbt-prod.arc-perso.aws.arc.pub/clavis/training/site/tbt/documents/";

// DOCUMENTATION (such as it is...)
// https://docs.arcxp.com/en/products/clavis/getting-started-with-clavis.html

const schemaName = "ans-feed-custom";

const params = {
  type: "text", // "popularity", "trending", "hot-trending", "similarity"
  limit: "number", // Defaults to 10
  section: "text", // Only works with "popularity", limits results to section (works via regex)
  documentID: "text", // type === "similarity" requires documentID
};

const resolve = (query) => {
  const { type, limit = null, section = null, documentID = null, size } = query;
  let requestUri = `${CLAVIS_BASE}`;
  if (type === "popularity") {
    requestUri += "recommendations";
  } else if (type === "trending") {
    requestUri += "recommendations/trending";
  } else if (type === "latest") {
    requestUri += "latest";
  } else if (type === "hot-trending") {
    requestUri += "recommendations/hot-trending";
  } else if (type === "similarity" && documentID) {
    requestUri += `${documentID}/recommendations`;
  } else {
    return null;
  }

  const queryParameters = [
    { label: "section", value: section },
    { label: "limit", value: limit },
  ]
    .map((parameter) => {
      return parameter?.label && parameter?.value
        ? `${parameter.label}=${parameter.value}`
        : null;
    })
    .filter((n) => n)
    .join("&");

  requestUri += queryParameters ? `?${queryParameters}` : ``;

  return requestUri;
};

// Excluded /sponsored content from any results.
const transform = (data) => {
  return {
    ...data,
    content_elements: data.content_elements.filter(
      (el) => !el.canonical_url?.startsWith("/sponsored")
    ),
  };
};

export default {
  resolve,
  transform,
  params,
  schemaName,
};
