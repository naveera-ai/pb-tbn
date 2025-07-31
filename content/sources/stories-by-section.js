/* /content/sources/stories-by-section.js */
import { CONTENT_BASE } from "fusion:environment";

const resolve = ({ section, size = 1, offset = 0 }) => {
  const body = encodeURIComponent(
    JSON.stringify({
      query: {
        bool: {
          must: [
            {
              term: {
                type: "story",
              },
            },
            {
              nested: {
                path: "taxonomy.sections",
                query: {
                  bool: {
                    must: {
                      term: {
                        "taxonomy.sections._id": section,
                      },
                    },
                  },
                },
              },
            },
          ],
        },
      },
    })
  );
  return `${CONTENT_BASE}/content/v4/search/published/?website=beacon-media&body=${body}&size=${size}&from=${offset}&sort=publish_date:desc`;
};

export default {
  resolve,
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
