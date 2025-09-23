const params = {
    website_url: ''
};

const schemaName = 'article';

const resolve = (query) => {
    const arcSite = query['arc-site'];
    return `/content/v4/stories/?website_url=${ query.website_url }&website=${ arcSite }`;
}

export default {
    resolve,
    params,
    schemaName
}