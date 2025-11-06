/* /content/sources/stories-by-section.js */
import { CONTENT_BASE } from "fusion:environment";
import { addResizedUrls } from "~/helpers/resizer/image-helpers";
import imageSizes from "~/helpers/resizer/resizer-sizes";
import { getFieldsDetails } from "../../helpers/utils";

const resolve = ({ section, size = 10, offset = 0 }) => {
  const sections = Array.isArray(section) ? section : [section];

  const body = encodeURIComponent(
    JSON.stringify({
      query: {
        bool: {
          must: [
            { term: { type: "story" } },
            {
              nested: {
                path: "taxonomy.sections",
                query: {
                  bool: {
                    must: [
                      {
                        terms: {
                          "taxonomy.sections._id": sections,
                        },
                      },
                    ],
                  },
                },
              },
            },
          ],
        },
      },
    })
  );

  const fields = getFieldsDetails();

  return `${CONTENT_BASE}/content/v4/search/published/?website=beacon-media&body=${body}&size=${size}&from=${offset}&sort=publish_date:desc&_sourceInclude=${fields}`;
};

const transform = (data) => {
  const { content_elements: contentElements = [] } = data;
  return {
    ...data,
    content_elements: contentElements.map((contentElement) =>
      addResizedUrls(contentElement, {
        presets: {
          promoItems: {
            ...imageSizes.horizontalSmall,
            ...imageSizes.horizontalMedium,
            ...imageSizes.horizontalLarge,
          },
        },
      })
    ),
  };
};

export default {
  resolve,
  transform,
  params: [
    {
      name: "section",
      displayName: "Section ID",
      type: "text",
    },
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
