const params = {
  section: "text",
};

const resolve = (query) => {
  const _id = query.section;
  return `/site/v3/website/beacon-media/section/?_id=${_id}`;
};

const transform = (data) => {
  if (data && data.inactive) {
    const error = new Error("Section is inactive.");
    error.statusCode = 404;
    throw error;
  }
  return data;
};

export default { resolve, params, transform };
