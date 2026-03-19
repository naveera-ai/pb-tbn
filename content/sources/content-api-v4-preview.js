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
    const { id, website } = key;
    const url = `${CONTENT_BASE}/content/v4/stories/?_id=${id}&website=${website || "beacon-media"}&published=false`;
    console.log("DEBUG SOURCE: resolve URL (Direct Fetch)", url);
    return url;
};

const transform = (data, query) => {
    console.log("DEBUG SOURCE: transform data results count", data?.results?.length);
    console.log("DEBUG SOURCE: transform direct ID", data?._id);

    // Support both direct story objects and search results array
    const story = data?.results?.[0] || (data?._id ? data : null);

    if (!story) {
        return {
            redirect_to_tbt: true,
            _debug_raw_data: data
        };
    }
    const preset = resizerSets[query.imageResizerSet];
    return {
        ...addResizedUrls(story, { presets: { ...preset } }),
        _debug_raw_data: data
    };
};

export default { resolve, transform, params, schemaName: "ans-document" };