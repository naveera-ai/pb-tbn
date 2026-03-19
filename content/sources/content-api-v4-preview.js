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
    // Search API returns 200 OK (empty) instead of 404, allowing the component to mount.
    // Using the exact syntax provided: q=_id:"ID"
    return `${CONTENT_BASE}/content/v4/search/?website=beacon-media&q=_id:"${id}"&published=false`;
};

const transform = (data, query) => {
    if (!data || !data.results || data.results.length === 0) {
        // Return a special flag for the component to handle the redirect
        return { redirect_to_tbt: true };
    }
    const preset = resizerSets[query.imageResizerSet];
    // Since search returns an array, we take the first result
    return addResizedUrls(data.results[0], { presets: { ...preset } });
};

export default { resolve, transform, params, schemaName: "ans-document" };