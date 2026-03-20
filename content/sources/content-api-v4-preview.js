import axios from "axios";
import { addResizedUrls } from "~/helpers/resizer/image-helpers";
import resizerSets from "~/helpers/resizer/resizer-sets";
import { CONTENT_BASE, ARC_ACCESS_TOKEN } from "fusion:environment";

const params = {
    id: "text",
    website: "text",
    "arc-site": "text",
    imageResizerSet: "text",
    imageResizerSetAdditions: "text"
};

const fetch = (key = {}) => {
    const { id } = key;
    const url = `${CONTENT_BASE}/content/v4/?website=beacon-media&_id=${id}&published=false`;

    const headers = {
        Authorization: `Bearer ${ARC_ACCESS_TOKEN}`
    };

    return axios.get(url, { headers })
        .then(response => response.data)
        .catch(error => {
            if (error.response && error.response.status === 404) {
                return { redirect_to_tbt: true };
            }
            throw error;
        });
};

const transform = (data, query) => {
    if (!data || data.redirect_to_tbt) {
        return {
            redirect_to_tbt: true,
        };
    }

    const preset = resizerSets[query.imageResizerSet];
    return {
        ...addResizedUrls(data, { presets: { ...preset } }),
    };
};

export default { fetch, transform, params, schemaName: "ans-document" };