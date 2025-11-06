import { CONTENT_BASE } from "fusion:environment";
import { addResizedUrls } from "~/helpers/resizer/image-helpers";
import imageSizes from "~/helpers/resizer/resizer-sizes";
import { getFieldsDetails } from "../../helpers/utils";

const fields = getFieldsDetails();

const resolve = (query) => {
  const { size, offset, collectionId } = query;
  const requestUri = `${CONTENT_BASE}/content/v4/collections/?website=beacon-media&_id=${collectionId}&published=true&size=${size}&from=${offset}&_sourceInclude=${fields}`;
  return `${requestUri}`;
};

const transform = (data) => {
  const { content_elements: contentElements } = data;
  return {
    ...data,
    content_elements: contentElements.map((contentElement) => {
      return addResizedUrls(contentElement, {
        presets: {
          promoItems: {
            ...imageSizes.horizontalSmall,
            ...imageSizes.horizontalMedium,
            ...imageSizes.horizontalLarge,
          },
        },
      });
    }),
  };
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
    },
  ],
};
