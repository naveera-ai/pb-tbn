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
    return `/content/v4/stories/?website=beacon-media&_id=${id}&published=false`;
};

const transform = (data, query) => {
    if (!data || Object.keys(data).length === 0 || data.error) {
        // Return a special flag for the component to handle the redirect
        return { redirect_to_tbt: true };
    }
    const preset = resizerSets[query.imageResizerSet];
    return addResizedUrls(data, { presets: { ...preset } });
};

export default { resolve, transform, params, schemaName: "ans-document" };