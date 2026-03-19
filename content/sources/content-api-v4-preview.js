import { addResizedUrls } from "~/helpers/resizer/image-helpers";
import resizerSets from "~/helpers/resizer/resizer-sets";
import { CONTENT_BASE } from "fusion:environment";

const params = {
    id: "text",
    website: "text",
    "arc-site": "text",
    imageResizerSet: "text",
    imageResizerSetAdditions: "text"
};

const resolve = (key = {}) => {
    const { id } = key;
    // Using Search API instead of direct fetch because Search returns 200 (empty) instead of 404
    // which allows the component to mount and redirect gracefully.
    return `${CONTENT_BASE}/content/v4/search/?website=beacon-media&q=_id:${id}&published=false`;
};

const transform = (data, query) => {
    const result = data?.results?.[0] || {};
    const preset = resizerSets[query.imageResizerSet];
    return addResizedUrls(result, { presets: { ...preset } });
};

export default { resolve, transform, params, schemaName: "ans-document" };