import { CONTENT_BASE } from "fusion:environment";
import { addResizedUrls, resizerSets } from "../../helpers/resizer/image-helpers";

const resolve = (query) => {
  const { size, offset, collectionId } = query;
  const requestUri = `${CONTENT_BASE}/content/v4/collections/?website=beacon-media&_id=${collectionId}&published=true&size=${size}&from=${offset}`;
  return `${requestUri}`;
};

const transform = (data, query) => {
  const preset = resizerSets[query.imageResizerSet];
  return addResizedUrls(data, {
    presets: {
      ...preset
    }
  });
};

export default {
  resolve,
  transform,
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
    },{
      name: "imageResizerSet",
      displayName: "imageResizerSet",
      type: "text",
      defaultValue: "",
    },{
      name: "imageResizerSetAdditions",
      displayName: "imageResizerSetAdditions",
      type: "text",
      defaultValue: "",
    },
  ],
};
