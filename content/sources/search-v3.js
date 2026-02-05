import { CONTENT_BASE } from "fusion:environment";

const resolve = (query) => {
    // Debugging
    console.log("Search-V3 Query Keys:", Object.keys(query));
    console.log("Search-V3 Query Values:", JSON.stringify(query));

    // Destructure using the NEW safe parameter names
    // Default to strict strings to match 'text' type
    const {
        keyword = "",
        p_offset = "0",
        p_limit = "20",
        sort = "latest",
        dateFilter = "all"
    } = query;

    // Construct Search Term
    let searchQuery = `type:story AND headlines.basic:*${keyword || ""}*`;

    // Date Logic
    if (dateFilter !== "all") {
        let dateRange = "";
        switch (dateFilter) {
            case "24h":
                dateRange = "[now-1d TO now]";
                break;
            case "7d":
                dateRange = "[now-7d TO now]";
                break;
            case "60d":
                dateRange = "[now-60d TO now]";
                break;
            case "12m":
                dateRange = "[now-365d TO now]";
                break;
            default:
                break;
        }
        if (dateRange) {
            searchQuery += ` AND display_date:${dateRange}`;
        }
    }

    // Sort Logic
    const sortParam = sort === "latest" ? "display_date:desc" : "relevance:desc";

    const params = new URLSearchParams({
        website: "beacon-media",
        q: searchQuery,
        sort: sortParam,
        _sourceInclude: "_id,created_date,headlines,additional_properties,promotional_media,taxonomy,subheadlines,description,canonical_url,website_url,display_date,first_image",
        from: p_offset,
        size: p_limit
    });

    const url = `${CONTENT_BASE}/content/v4/search/published?${params.toString()}`;
    console.log("Fusion Side Content API URL (V3):", url);
    return url;
};

export default {
    resolve,
    params: [
        {
            name: "keyword",
            displayName: "Keyword",
            type: "text"
        },
        {
            name: "p_offset",
            displayName: "Offset",
            type: "text"
        },
        {
            name: "p_limit",
            displayName: "Limit",
            type: "text"
        },
        {
            name: "sort",
            displayName: "Sort",
            type: "text"
        },
        {
            name: "dateFilter",
            displayName: "Date Filter",
            type: "text"
        }
    ]
};
