/* /content/sources/stories-by-section.js */
import { CONTENT_BASE } from "fusion:environment";
import { useFusionContext } from "fusion:context";
import { sections } from "../../config/section-data";

const resolve = ({ section, size = 1, offset = 0 }) => {
  const { requestUri } = useFusionContext();
  const path = requestUri?.split("?")[0] || "/";
  const segments = path
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .filter(Boolean);

  const countyUrl = segments[0] || "";
  console.log("countyUrl", countyUrl);

  const countySections = sections.filter(
    (sectionObj) => sectionObj.url === countyUrl
  );
  console.log("countySections", countySections);
  console.log("section", section);

  console.log("publication", countySections.publication);
  const pubSections = [];
  countySections.publication.forEach((element) => {
    pubSections.push(element.url);
  });
  console.log("pubSections :: ", pubSections);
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
                        "taxonomy.sections._id": [
                          "/pinellas/seminole-beaches",
                          "/pinellas/belleair-largo-bee",
                          "/pinellas/clearwater-dunedin",
                          "/pinellas/tarpon-springs-east-lake",
                          "/pinellas/palm-harbor-safety-harbor-oldsmar",
                        ],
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
