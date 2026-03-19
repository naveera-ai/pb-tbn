import { addResizedUrls } from "~/helpers/resizer/image-helpers";
import resizerSets from "~/helpers/resizer/resizer-sets";

const params = {
    id: "text",
    website: "text",
    "arc-site": "text",
    imageResizerSet: "text",
    imageResizerSetAdditions: "text"
};

const resolve = (key = {}) => {
    const { id } = key;
    return `/content/v4/search/?website=tbt,beacon-media&q=_id:${id}&published=false`;
};

const transform = (data, query) => {
    const result = data?.results?.[0] || {};
    const preset = resizerSets[query.imageResizerSet];
    return addResizedUrls(result, { presets: { ...preset } });
};

export default { resolve, transform, params, schemaName: "ans-document" };