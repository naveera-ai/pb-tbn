import React, { useEffect, useState } from 'react';
import { useFusionContext } from "fusion:context";
import { useContent } from "fusion:content";
import BeaconSearchIcon from "~/resources/icons/BeaconSearchIcon";
import { generatePath, getImageValues, imageSizes } from "~/helpers/utils";
import BasicImageV2 from "../../../global/images/basic-image-v2";
import DefaultImage from "~/resources/images/default-image.svg";
import "./search.scss";

const SearchResults = () => {
    const fusionContext = useFusionContext();
    const { requestUri } = fusionContext || {};

    const [results, setResults] = useState([]);
    const [isAdvancedOpen, setIsAdvancedOpen] = useState(true);

    // Pagination state
    const [offset, setOffset] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const PAGE_SIZE = 20;

    // Filters & Sort State
    const [sortBy, setSortBy] = useState("latest");
    const [dateFilter, setDateFilter] = useState("all");

    // 1. Get the query term from the URL safely
    let searchTerm = "";
    if (requestUri) {
        const queryString = requestUri.split("?")[1];
        const urlParams = new URLSearchParams(queryString);
        searchTerm = urlParams.get("q");
    } else if (typeof window !== "undefined") {
        const queryParams = new URLSearchParams(window.location.search);
        searchTerm = queryParams.get("q");
    }

    // Local state for the input box, initialized with URL term
    const [inputTerm, setInputTerm] = useState(searchTerm || "");

    // Using Fusion useContent hook
    const searchData = useContent({
        source: "search-v3",
        query: {
            keyword: searchTerm || "",
            p_limit: PAGE_SIZE,
            p_offset: offset,
            sort: sortBy,
            dateFilter: dateFilter
        }
    });

    useEffect(() => {
        if (searchTerm) {
            setInputTerm(searchTerm);
            setResults([]);
            setOffset(0);
            setHasMore(true);
        }
    }, [searchTerm]);

    useEffect(() => {
        setOffset(0);
        setResults([]);
        setHasMore(true);
    }, [sortBy, dateFilter]);

    // Handle incoming data
    useEffect(() => {
        if (searchData && searchData.content_elements) {
            const newContent = searchData.content_elements;

            if (newContent.length < PAGE_SIZE) {
                setHasMore(false);
            }

            setResults(prev => {
                if (offset === 0) {
                    return newContent;
                }
                const existingIds = new Set(prev.map(i => i._id));
                const filteredNew = newContent.filter(i => !existingIds.has(i._id));
                return [...prev, ...filteredNew];
            });
        }
    }, [searchData, offset]);


    const handleSearch = () => {
        if (typeof window !== "undefined") {
            // Use generatePath for safer navigation in dev/sandbox
            const path = generatePath("/search");
            // If generatePath adds query params (like ?_website=...), use & to append q
            const separator = path.includes("?") ? "&" : "?";
            window.location.href = `${path}${separator}q=${encodeURIComponent(inputTerm)}`;
        }
    };

    const handleLoadMore = () => {
        setOffset(prev => prev + PAGE_SIZE);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSearch();
    };

    const isLoading = !searchData && searchTerm;

    if (isLoading && results.length === 0) return <div className="search-results-page">Loading...</div>;

    return (
        <div className="search-results-page">
            <div className="search-header-section">
                <div className="showing-text">Showing search results for:</div>
                <div className="query-row">
                    <div className="search-input-group">
                        <input
                            type="text"
                            value={inputTerm}
                            onChange={(e) => setInputTerm(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <button onClick={handleSearch} aria-label="Search">
                            <BeaconSearchIcon />
                        </button>
                    </div>
                </div>
            </div>

            <div className="advanced-search-container">
                <div
                    className="toggle-trigger"
                    onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
                >
                    Advanced Search
                    <span className={`arrow ${isAdvancedOpen ? 'open' : ''}`}>▲</span>
                </div>

                {isAdvancedOpen && (
                    <>
                        <div className="filters-panel">
                            <div className="filter-group">
                                <label>Sort by:</label>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="latest">Latest</option>
                                    <option value="relevance">Relevance</option>
                                </select>
                            </div>
                            <div className="filter-group">
                                <label>Show me:</label>
                                <select
                                    value={dateFilter}
                                    onChange={(e) => setDateFilter(e.target.value)}
                                >
                                    <option value="all">All Available</option>
                                    <option value="24h">Past 24 Hours</option>
                                    <option value="7d">Past 7 Days</option>
                                    <option value="60d">Past 60 Days</option>
                                    <option value="12m">Past 12 Months</option>
                                </select>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {(!results || results.length === 0) && !isLoading ? (
                <p>No results found.</p>
            ) : (
                <>
                    <ul className="results-list">
                        {results.map((item, index) => {
                            const image = getImageValues(item);
                            const imageUrl = image?.url;
                            const publication = item.taxonomy?.primary_section?.name ||
                                (item.taxonomy?.sections || [])[0]?.name ||
                                "Tampa Bay Times";

                            const dateStr = item.display_date || item.created_date;
                            const displayDate = dateStr ? new Date(dateStr).toLocaleDateString("en-US", {
                                year: 'numeric', month: 'long', day: 'numeric',
                                timeZone: 'America/New_York'
                            }) : "";

                            // Ensure correct link generation
                            const linkUrl = generatePath(item.website_url || item.canonical_url || "#");

                            return (
                                <li key={`${item._id}-${index}`} className="result-item">
                                    <div className="result-image">
                                        <a href={linkUrl}>
                                            {image ? (
                                                <BasicImageV2
                                                    displayCaption={false}
                                                    imageSizes={imageSizes}
                                                    imageObject={{ ...image }}
                                                    published={image?.additional_properties?.published}
                                                    publishDate={image?.created_date || image?.last_updated_date}
                                                />
                                            ) : (
                                                <img src={DefaultImage} alt={item.headlines?.basic} />
                                            )}
                                        </a>
                                    </div>
                                    <div className="result-content">
                                        <h3>
                                            <a href={linkUrl}>
                                                {item.headlines?.basic || "No Headline"}
                                            </a>
                                        </h3>
                                        <div className="meta-info">
                                            {displayDate && <span className="date">{displayDate}</span>}
                                        </div>
                                        <p className="description">
                                            {item.description?.basic || item.subheadlines?.basic}
                                        </p>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                    {hasMore && (
                        <div className="load-more-container" style={{ textAlign: "center", marginTop: "30px" }}>
                            <button
                                className="load-more-btn"
                                onClick={handleLoadMore}
                                style={{
                                    backgroundColor: "transparent",
                                    color: "#1b62b7",
                                    border: "1px solid #1b62b7",
                                    padding: "10px 30px",
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    borderRadius: "20px",
                                    cursor: "pointer",
                                    transition: "all 0.2s"
                                }}
                            >
                                Load More
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};
export default SearchResults;