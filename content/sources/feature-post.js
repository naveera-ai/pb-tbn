import { CONTENT_BASE } from "fusion:environment";

const resolve = (query) => {
  const { size, offset } = query;
  const requestUri = `${CONTENT_BASE}/content/v4/search/published?website=beacon-media&q=type:story AND taxonomy.tags.slug:featured&sort=display_date%3Adesc&size=${size}&from=${offset}&published=true`;
  return `${requestUri}`;
};

export default {
  resolve,
  params: [
    {
      name: "size",
      displayName: "Size",
      type: "number",
    },
    {
      name: "offset",
      displayName: "Offset",
      type: "number",
    },
  ],
};
