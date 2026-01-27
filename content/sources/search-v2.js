import { CONTENT_BASE } from "fusion:environment";

const resolve = (query) => {
    // Debugging - Log keys to see what is actually passed
    console.log("Search-V2 Incoming Query Object Keys:", Object.keys(query));
    console.log("Search-V2 Incoming Query Object Values:", JSON.stringify(query));

    const { q, start = "0", size = "20", sort = "latest", dateFilter = "all" } = query;

    // Construct Search Term
    let searchQuery = `type:story AND headlines.basic:*${q || ""}*`;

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
    const sortParam = sort === "latest" ? "display_date:desc" : "score:desc";

    const params = new URLSearchParams({
        website: "beacon-media",
        q: searchQuery,
        sort: sortParam,
        _sourceInclude: "_id,created_date,headlines,additional_properties,promotional_media,taxonomy,subheadlines,description,canonical_url,website_url,display_date,first_image",
        from: start,
        size
    });

    const url = `${CONTENT_BASE}/content/v4/search/published?${params.toString()}`;
    console.log("Fusion Side Content API URL (V2):", url);
    return url;
};

// Switching to Object-style params to see if it fixes mapping
const params = {
    q: "",
    start: "0",
    size: "20",
    sort: "latest",
    dateFilter: "all"
};

export default {
    resolve,
    params
};
