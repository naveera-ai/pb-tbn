export default {
  params: {
    id: "text",
    website: "text",
  },

  resolve: (query = {}) => {
  const { id, website } = query;

  if (!id) return null;

  // Always return a clean URI
  let uri = `/photo/api/v2/gallery/${id}`;
  if (website && website !== "undefined") {
    uri += `?website=${website}`;
  }

  return uri;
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
};