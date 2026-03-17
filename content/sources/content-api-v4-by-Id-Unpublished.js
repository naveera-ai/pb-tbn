const params = {
    id: "text",
    website: "text"
};

const resolve = (key = {}) => {
    const { id, website } = key;
    return `/content/v4/stories?_id=${id}&website=${website || "beacon-media"}&published=false`;
};

export default { resolve, params, schemaName: "ans-document" };