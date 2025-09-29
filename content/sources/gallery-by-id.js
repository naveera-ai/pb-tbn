export default {
  resolve: (key = {}) => {
    const { id } = key;
    if (!id) return null;

    return `/photo/api/v2/gallery/${id}`;
  },
};