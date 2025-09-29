export default {
    params: {
        id: "text",
        website: "text",

    resolve: (query = {}) => {
        const { id, website } = query;
        if (!id) return null;
        return `/photo/api/v2/gallery/${id}${website ? `?website=${website}` : ""}`;
    },


  transform: (data = {}) => {
    if (!data) return null;

    return {
      _id: data._id,
      type: data.type || "gallery",
      headlines: data.headlines || {},
      description: data.description || "",
      content_elements: data.content_elements || [],
    };
  },
},
};