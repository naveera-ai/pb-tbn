/* eslint-disable no-param-reassign */
/* eslint-disable import/extensions */
/* eslint-disable camelcase */
import axios from "axios";
import { API_BASE_URL, API_AUTHORIZATION } from "fusion:environment";

const fetch = (query) => {
  const { publicationsName, editionType } = query;
  const url = `${API_BASE_URL}/v1/editions?type=${editionType}`;

  return axios
    .get(url, {
      headers: {
        Authorization: API_AUTHORIZATION,
      },
    })
    .then((response) => {
      const { data } = response.data;

      const normalize = (s) =>
        String(s || "")
          .toLowerCase()
          .replace(/[\s_]+/g, "-")
          .replace(/[^a-z0-9-]/g, "")
          .replace(/-+/g, "-")
          .replace(/(^-+|-+$)/g, "");

      const editions = data
        .map((item) => {
          const match = item?.cover?.match(
            new RegExp(
              `${editionType}/(.+?)\\s+(\\d{2}-\\d{2}-\\d{4})\\.(png|jpe?g)$`,
              "i"
            )
          );

          if (!match) return null;

          const [, editionName, editionDate] = match;

          // optional filtering logic
          if (publicationsName) {
            const pubs = Array.isArray(publicationsName)
              ? publicationsName
              : [publicationsName];
            const isMatch = pubs.some((p) => {
              const np = normalize(p);
              const ne = normalize(editionName);
              return np === ne || np.includes(ne) || ne.includes(np);
            });
            if (!isMatch) return null;
          }

          return {
            ...item,
            editionName,
            editionDate,
          };
        })
        .filter(Boolean);

      console.log("fetched data", editions);

      return { editions };
    })
    .catch((error) => {
      console.error("Error fetching e-edition data:", error);
      return { editions: [] };
    });
};

export default {
  schemaName: "ans-document",
  fetch,
  params: [
    {
      name: "publicationsName",
      displayName: "Publication Name (optional)",
      type: "text",
    },
    {
      name: "editionType",
      displayName: "E-Edition Type",
      type: "select",
      options: [
        { name: "week-edition", value: "week-edition" },
        { name: "special-editions", value: "special-editions" },
      ],
      defaultValue: "week-edition",
    },
  ],
};
