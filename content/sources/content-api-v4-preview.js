import { addResizedUrls } from "~/modules/resizer/image-helpers";
import resizerSets from "~/modules/resizer/resizer-sets";

const params = {
    id: "text",
    imageResizerSet: "text",
    imageResizerSetAdditions: "text"
};

const resolve = (key = {}) => {
    const website = key["arc-site"] || "beacon-media"; // replace with your site ID
    const { id } = key;
    return `/content/v4/?website=${website}&_id=${id}&published=false`;
};

const transform = (data, query) => {
    const preset = resizerSets[query.imageResizerSet];
    return addResizedUrls(data, { presets: { ...preset } });
};

export default { resolve, transform, params };