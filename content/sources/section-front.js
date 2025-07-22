import { CONTENT_BASE } from "fusion:environment";

const resolve = ({ section, size = 10, offset = 0 }) => {
  const storySection = section && section !== "banditov2apitests" ? section : "news";
  return `${CONTENT_BASE}/content/v4/search/published?website=florida-trend&q=type:story+AND+taxonomy.primary_section._id:"/${storySection}"&sort=display_date:desc&size=${size}&published=true&from=${offset}`;
};

export default {
  resolve,
  params: [
    { name: "section", displayName: "Section", type: "text" },
    { name: "size", displayName: "Size", type: "number" },
    { name: "offset", displayName: "Offset", type: "number" },
  ],
};
