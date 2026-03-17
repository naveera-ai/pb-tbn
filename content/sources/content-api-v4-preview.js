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
    const website = key.website || key["arc-site"] || "beacon-media";
    const { id } = key;
    return `/content/v4/?website=${website}&_id=${id}&published=false`;
};

const transform = (data, query) => {
    const preset = resizerSets[query.imageResizerSet];
    return addResizedUrls(data, { presets: { ...preset } });
};

export default { resolve, transform, params, schemaName: "ans-document" };