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
    const url = `${CONTENT_BASE}/content/v4/search/?website=beacon-media&q=_id:"${id}"&published=false`;
    console.log("DEBUG SOURCE: resolve URL", url);
    return url;
};

const transform = (data, query) => {
    console.log("DEBUG SOURCE: transform data results length", data?.results?.length);
    if (!data || !data.results || data.results.length === 0) {
        return {
            redirect_to_tbt: true,
            _debug_raw_data: data // Pass data for inspection
        };
    }
    const preset = resizerSets[query.imageResizerSet];
    return {
        ...addResizedUrls(data.results[0], { presets: { ...preset } }),
        _debug_raw_data: data
    };
};

export default { resolve, transform, params, schemaName: "ans-document" };