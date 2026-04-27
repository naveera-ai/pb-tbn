import axios from "axios";
import { addResizedUrls } from "~/helpers/resizer/image-helpers";
import resizerSets from "~/helpers/resizer/resizer-sets";
import { CONTENT_BASE, ARC_ACCESS_TOKEN, DOMAIN_NAME } from "fusion:environment";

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
                // Throw a redirect error — Arc Fusion's PageBuilder catches this and
                // issues a true HTTP 302 redirect before rendering any HTML.
                const redirectError = new Error("Redirecting to TBT for preview");
                redirectError.statusCode = 302;
                redirectError.location = `${DOMAIN_NAME}/ellipsis-preview/${id}/?_ignoreCache=true`;
                throw redirectError;
            }
            throw error;
        });
};

const transform = (data, query) => {
    const preset = resizerSets[query.imageResizerSet];
    return {
        ...addResizedUrls(data, { presets: { ...preset } }),
    };
};

export default { fetch, transform, params, schemaName: "ans-document" };