export default {
  params: {
    id: "text",
    website: "text",
  },

  resolve: (query = {}) => {
    const { id, website } = query;
    if (!id || !website) return null;

    return `/photo/api/v2/gallery/${id}?website=${website}`;
  },

  transform: (data) => {
    if (!data) return null;

    return {
      content_elements: data.content_elements || [],
      headlines: data.headlines || {},
      description: data.description || "",
    };
  },
};
