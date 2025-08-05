import { CONTENT_BASE } from "fusion:environment";

const resolve = (query) => {
  const { size, offset, collectionId } = query;
  const requestUri = `${CONTENT_BASE}/content/v4/collections/?website=beacon-media&_id=${collectionId}&published=true&size=${size}&from=${offset}`;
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
    {
      name: "collectionId",
      displayName: "Collection ID",
      type: "text",
      defaultValue: "",
    },
  ],
};
