import { CONTENT_BASE } from "fusion:environment";

const resolve = (query) => {
  const { website, website_url } = query;
  const requestUri = `${CONTENT_BASE}/content/v4/?website=${website}&website_url=${website_url}`;
  return requestUri;
};

export default {
  resolve,
  params: [
    {
      name: "website",
      displayName: "Website",
      type: "text",
    },
    {
      name: "website_url",
      displayName: "website_url",
      type: "text",
    },
  ],
};