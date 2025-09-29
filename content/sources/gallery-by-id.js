export default {
  params: {
    website: "text",
  },

  resolve: ({ website } = {}) => {
    // Fetch the gallery list and pick the first gallery
    let uri = `/photo/galleries/v2/?sort=-updated_date&limit=1`;
    if (website) {
      uri += `&website=${website}`;
    }
    return uri;
  },

  transform: (data = {}) => {
    if (!data || !data.galleries || data.galleries.length === 0) return null;

    // Pick the first gallery from the list
    const gallery = data.galleries[0];

    return {
      _id: gallery._id,
      type: gallery.type || "gallery",
      headlines: gallery.headlines || {},
      description: gallery.description || "",
      content_elements: gallery.content_elements || [],
    };
  },
};
