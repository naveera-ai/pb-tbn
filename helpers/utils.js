import { ENVIRONMENT, ARC_MX_ID } from "fusion:environment";
import { func } from "prop-types";
import { useFusionContext } from "fusion:context";
import { sections, socialLinksBasedOnPublication } from "~/config/section-data";

export const formatToDayLabel = (date) => {
  if (!date) return null;
  const updateDate = new Date(date);
  const currentDate = new Date();
  const diff = Math.round(
    (currentDate.getTime() - updateDate.getTime()) / (60 * 1000)
  );

  let timestamp;
  if (diff < 0) {
    return null;
  }
  if (diff < 60) {
    timestamp =
      diff === 0 ? "Just now" : `${diff} minute${diff === 1 ? "" : "s"} ago`;

    return timestamp;
  }
  if (diff < 60 * 6) {
    const hours = Math.floor((diff + 15) / 60);
    timestamp = `${hours} hour${hours === 1 ? "" : "s"} ago`;
    return timestamp;
  }
  if (diff < 60 * 48) {
    if (updateDate.getDay() === currentDate.getDay()) {
      timestamp = "Earlier today";
    } else {
      timestamp = "Yesterday";
    }
    return timestamp;
  }
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  let text = `${months[updateDate.getMonth()]} ${updateDate.getDate()}`;
  if (updateDate.getFullYear() !== currentDate.getFullYear()) {
    text = `${text}, ${updateDate.getFullYear()}`;
  }

  return text;
};

export const findParent = (data) => {
  let details = data?.taxonomy?.primary_section?.parent?.default;
  const segment = details?.split("/").pop();

  let formatted = segment
    ?.split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  formatted = formatted == "Ae" ? "A&E" : formatted;

  return formatted;
};

export const notLodashGet = (obj, path, defValue) => {
  if (!path) return undefined;
  const pathArray = Array.isArray(path) ? path : path.match(/([^[.\]])+/g);
  const result = pathArray.reduce((prevObj, key) => {
    return prevObj && prevObj[key];
  }, obj);
  return result === undefined ? defValue : result;
};

export function truncateByCharacters(text, charLimit) {
  if (!text || typeof text !== "string") return "";
  return text.length > charLimit ? text.slice(0, charLimit) + "..." : text;
}

export const findCategory = (item) => {
  return item?.websites?.["beacon-media"]?.website_section?.name
    ? item.websites["beacon-media"].website_section.name
        .charAt(0)
        .toUpperCase() +
        item.websites["beacon-media"].website_section.name.slice(1)
    : "";
};

export const sectionsIdNestedCondition = (sections, website) => {
  return {
    nested: {
      path: "taxonomy.sections",
      query: {
        bool: {
          must: [
            {
              terms: {
                "taxonomy.sections._id": itemsToArray(sections),
              },
            },
            {
              term: {
                "taxonomy.sections._website": website,
              },
            },
          ],
        },
      },
    },
  };
};

export const tagsTextSearchCondition = (tags) => {
  return {
    terms: {
      "taxonomy.tags.slug": itemsToArray(tags),
    },
  };
};

export const collectionsCondition = (collectionIds) => {
  return {
    _id: { "!in": itemsToArray(collectionIds) },
  };
};

export const itemsToArray = (itemString = "") => {
  if (itemString === "" || itemString === null) return [];
  return itemString.split(",").map((item) => {
    return item.replace(/"/g, "");
  });
};

export const generatePath = (path) => {
  const basePath =
    ENVIRONMENT === "tbt-sandbox-2a693e6d" || ENVIRONMENT === "localhost"
      ? "/pf"
      : "";
  return `${basePath}${path}/?_website=beacon-media&mxId=${
    ENVIRONMENT === "localhost" ? "00000000" : "2a693e6d"
  }`;
};

export const getFullPath = (requestUri = "") => {
  const path = requestUri?.split("?")[0] || "";
  const match = path
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .filter(Boolean);
  return match.length > 0 ? path : "";
};

export const getPathName = (requestUri = "") => {
  const path = requestUri?.split("?")[0] || "/";
  const match = path
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .filter(Boolean);
  const name = match[match.length - 1];
  return name;
};

export const getRotatorId = (sections, requestUri = "") => {
  let name = getFullPath(requestUri);
  console.log("sections", sections, name);
  const filtered = findNodeBySiteUrl(sections, name);
  console.log("filtered", filtered?.site?.rotator_id);
  return filtered?.site?.rotator_id;
};

/**
 * Extracts publication and category from the URL path.
 * - In sandbox/localhost, looks after '/pf'.
 * - In production, looks after the base URL.
 * Returns { publication, category } or null if not enough segments.
 */
export function getPublicationAndCategoryFromUrl(requestUri) {
  let path;
  if (requestUri) path = requestUri.split("?")[0];
  if (!path) return null; // Guard: if path is undefined/null, return null
  let segments = path.replace(/^\//, "").split("/").filter(Boolean);

  if (segments.length >= 2) {
    return {
      county: segments[0],
      publication: segments[1],
      category: segments[2] || null,
    };
  }
  return null;
}
export function bindMxIdwithUrl(url) {
  const mxId = ARC_MX_ID || "00000000";
  console.log("ARC_MX_IDARC_MX_IDARC_MX_ID", ARC_MX_ID);
  
  if (url && url.includes("?")) {
    return `${url}&mxId=${mxId}`;
  } else if (url) {
    return `${url}?mxId=${mxId}`;
  }
  return url;
}
export function getSocialLinks(publication) {
  let foundedObj =
    socialLinksBasedOnPublication.find((item) => item.name === publication) ||
    null;
  return foundedObj;
}

export function findNodeBySiteUrl(node, target) {
  if (node._id && node._id === target.replace(/\/$/, "")) {
    return node;
  }

  if (node.children && node.children.length > 0) {
    for (const child of node.children) {
      const found = findNodeBySiteUrl(child, target);
      if (found) return found;
    }
  }

  return null;
}

export function findByUrl(sections, path) {
  for (const section of sections) {
    // 1. Match county level
    if (section.url === path) return section;

    // 2. Check publications
    if (section.publication) {
      for (const pub of section.publication) {
        if (pub.url === path) return pub;

        // 3. Check categories inside publication
        if (pub.category) {
          for (const cat of pub.category) {
            if (cat.url === path) return cat;
          }
        }
      }
    }
  }

  return null; // not found
}

const output = {
  _website: "beacon-media",
  _id: "/",
  name: "Beacon Media",
  node_type: "section",
  children: [
    {
      _id: "/pinellas",
      _website: "beacon-media",
      name: "Pinellas",
      inactive: false,
      ancestors: {
        default: [],
      },
      parent: {
        default: "/",
      },
      _admin: {
        alias_ids: ["/pinellas"],
      },
      advertising: {
        adbridg_kvp: {},
      },
      newsletters: {
        newsletter_article: null,
        newsletter_blurb: null,
        newsletter_headline: null,
        newsletter_id: null,
        newsletter_image: null,
        newsletter_section_front: null,
        newsletter_subheadline: null,
        newsletter_subscribers_only: "false",
      },
      promo: {
        house_promo_disable: "false",
        house_promo_image: null,
        house_promo_link: null,
      },
      site: {
        rotator_id: "WVEWCAUJA5B2ZDAJ75VGKTDCSE",
        site_description: "pinellas",
        site_keywords: "pinellas",
        site_title: "pinellas",
        site_url: "/pinellas",
      },
      site_topper: {
        site_logo_image: null,
      },
      node_type: "section",
      children: [
        {
          _id: "/pinellas/seminole-beaches",
          _website: "beacon-media",
          name: "Seminole & Beaches",
          inactive: false,
          ancestors: {
            default: ["/pinellas"],
          },
          parent: {
            default: "/pinellas",
          },
          _admin: {
            alias_ids: ["/seminole-beaches"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: "QKTQOKDPKFCONAPBSTMZUYRJDI",
            site_description: "seminole-beaches",
            site_keywords: "seminole-beaches",
            site_title: "seminole-beaches",
            site_url: "seminole-beaches",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/pinellas/seminole-beaches/home",
              _website: "beacon-media",
              name: "Home",
              inactive: false,
              ancestors: {
                default: ["/pinellas", "/pinellas/seminole-beaches"],
              },
              parent: {
                default: "/pinellas/seminole-beaches",
              },
              _admin: {
                alias_ids: ["/home"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "home",
                site_keywords: "home",
                site_title: "home",
                site_url: "home",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
            {
              _id: "/pinellas/seminole-beaches/news",
              _website: "beacon-media",
              name: "News",
              inactive: false,
              ancestors: {
                default: ["/pinellas", "/pinellas/seminole-beaches"],
              },
              parent: {
                default: "/pinellas/seminole-beaches",
              },
              _admin: {
                alias_ids: ["/news"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "news",
                site_keywords: "news",
                site_title: "news",
                site_url: "news",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
            {
              _id: "/pinellas/seminole-beaches/sports",
              _website: "beacon-media",
              name: "Sports",
              inactive: false,
              ancestors: {
                default: ["/pinellas", "/pinellas/seminole-beaches"],
              },
              parent: {
                default: "/pinellas/seminole-beaches",
              },
              _admin: {
                alias_ids: ["/sports"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "sports",
                site_keywords: "sports",
                site_title: "sports",
                site_url: "sports",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [
                {
                  _id: "/pinellas/seminole-beaches/sports/basketball",
                  _website: "beacon-media",
                  name: "basketball",
                  inactive: false,
                  ancestors: {
                    default: [
                      "/pinellas/seminole-beaches/sports",
                      "/pinellas/seminole-beaches",
                      "/pinellas",
                      "/",
                    ],
                  },
                  parent: {
                    default: "/pinellas/seminole-beaches/sports",
                  },
                  _admin: {
                    alias_ids: ["/basketball"],
                  },
                  advertising: {
                    adbridg_kvp: {},
                  },
                  newsletters: {
                    newsletter_article: null,
                    newsletter_blurb: null,
                    newsletter_headline: null,
                    newsletter_id: null,
                    newsletter_image: null,
                    newsletter_section_front: null,
                    newsletter_subheadline: null,
                    newsletter_subscribers_only: "false",
                  },
                  promo: {
                    house_promo_disable: "false",
                    house_promo_image: null,
                    house_promo_link: null,
                  },
                  site: {
                    rotator_id: null,
                    site_description: "basketball",
                    site_keywords: "basketball",
                    site_title: "basketball",
                    site_url: "basketball",
                  },
                  site_topper: {
                    site_logo_image: null,
                  },
                  node_type: "section",
                  order: {
                    default: 4001,
                  },
                  children: [],
                },
                {
                  _id: "/pinellas/seminole-beaches/sports/hockey",
                  _website: "beacon-media",
                  name: "hockey",
                  inactive: false,
                  ancestors: {
                    default: [
                      "/pinellas/seminole-beaches/sports",
                      "/pinellas/seminole-beaches",
                      "/pinellas",
                      "/",
                    ],
                  },
                  parent: {
                    default: "/pinellas/seminole-beaches/sports",
                  },
                  _admin: {
                    alias_ids: ["/hockey"],
                  },
                  advertising: {
                    adbridg_kvp: {},
                  },
                  newsletters: {
                    newsletter_article: null,
                    newsletter_blurb: null,
                    newsletter_headline: null,
                    newsletter_id: null,
                    newsletter_image: null,
                    newsletter_section_front: null,
                    newsletter_subheadline: null,
                    newsletter_subscribers_only: "false",
                  },
                  promo: {
                    house_promo_disable: "false",
                    house_promo_image: null,
                    house_promo_link: null,
                  },
                  site: {
                    rotator_id: null,
                    site_description: "hockey",
                    site_keywords: "hockey",
                    site_title: "hockey",
                    site_url: "hockey",
                  },
                  site_topper: {
                    site_logo_image: null,
                  },
                  node_type: "section",
                  order: {
                    default: 4002,
                  },
                  children: [],
                },
              ],
            },
            {
              _id: "/pinellas/seminole-beaches/photos",
              _website: "beacon-media",
              name: "Photos",
              inactive: false,
              ancestors: {
                default: ["/pinellas", "/pinellas/seminole-beaches"],
              },
              parent: {
                default: "/pinellas/seminole-beaches",
              },
              _admin: {
                alias_ids: ["/photos"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "Photos",
                site_keywords: "Photos",
                site_title: "Photos",
                site_url: "Photos",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
        {
          _id: "/pinellas/st-petersburg",
          _website: "beacon-media",
          name: "St. Petersburg",
          inactive: false,
          ancestors: {
            default: ["/pinellas"],
          },
          parent: {
            default: "/pinellas",
          },
          _admin: {
            alias_ids: ["/st-petersburg"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: "5B2NTB5DRJAFVHJWF6MYSFHHCM",
            site_description: "st-petersburg",
            site_keywords: "st-petersburg",
            site_title: "st-petersburg",
            site_url: "st-petersburg",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/pinellas/st-petersburg/business",
              _website: "beacon-media",
              name: "Business",
              inactive: false,
              ancestors: {
                default: ["/pinellas", "/pinellas/st-petersburg"],
              },
              parent: {
                default: "/pinellas/st-petersburg",
              },
              _admin: {
                alias_ids: ["/business"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "business",
                site_description: "business",
                site_keywords: "business",
                site_title: "business",
                site_url: "business",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
            {
              _id: "/pinellas/st-petersburg/news",
              _website: "beacon-media",
              name: "News",
              inactive: false,
              ancestors: {
                default: ["/pinellas", "/pinellas/st-petersburg"],
              },
              parent: {
                default: "/pinellas/st-petersburg",
              },
              _admin: {
                alias_ids: ["/news"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "PMYDKRAE2ZBD3ER6VOSRFQKIOM",
                site_description: "news",
                site_keywords: "news",
                site_title: "news",
                site_url: "/news",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
        {
          _id: "/pinellas/belleair-largo-bee",
          _website: "beacon-media",
          name: "Belleair & Largo Bee",
          inactive: false,
          ancestors: {
            default: ["/pinellas"],
          },
          parent: {
            default: "/pinellas",
          },
          _admin: {
            alias_ids: ["/belleair-largo-bee"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "belleair-largo-bee",
            site_keywords: "belleair-largo-bee",
            site_title: "belleair-largo-bee",
            site_url: "belleair-largo-bee",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/pinellas/belleair-largo-bee/home",
              _website: "beacon-media",
              name: "Home",
              inactive: false,
              ancestors: {
                default: ["/pinellas", "/pinellas/belleair-largo-bee"],
              },
              parent: {
                default: "/pinellas/belleair-largo-bee",
              },
              _admin: {
                alias_ids: ["/home"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "home",
                site_keywords: "home",
                site_title: "home",
                site_url: "home",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
            {
              _id: "/pinellas/belleair-largo-bee/news",
              _website: "beacon-media",
              name: "News",
              inactive: false,
              ancestors: {
                default: ["/pinellas", "/pinellas/belleair-largo-bee"],
              },
              parent: {
                default: "/pinellas/belleair-largo-bee",
              },
              _admin: {
                alias_ids: ["/news"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "news",
                site_description: "news",
                site_keywords: "news",
                site_title: "news",
                site_url: "News",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
        {
          _id: "/pinellas/clearwater-dunedin",
          _website: "beacon-media",
          name: "Clearwater & Dunedin",
          inactive: false,
          ancestors: {
            default: ["/pinellas"],
          },
          parent: {
            default: "/pinellas",
          },
          _admin: {
            alias_ids: ["/clearwater-dunedin"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "clearwater-dunedin",
            site_keywords: "clearwater-dunedin",
            site_title: "clearwater-dunedin",
            site_url: "clearwater-dunedin",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/pinellas/clearwater-dunedin/sports",
              _website: "beacon-media",
              name: "Sports",
              inactive: false,
              ancestors: {
                default: ["/pinellas", "/pinellas/clearwater-dunedin"],
              },
              parent: {
                default: "/pinellas/clearwater-dunedin",
              },
              _admin: {
                alias_ids: [""],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "sports",
                site_description: "sports",
                site_keywords: "sports",
                site_title: "sports",
                site_url: "sports",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
        {
          _id: "/pinellas/tarpon-springs-east-lake",
          _website: "beacon-media",
          name: "Tarpon Springs & East Lake",
          inactive: false,
          ancestors: {
            default: ["/pinellas"],
          },
          parent: {
            default: "/pinellas",
          },
          _admin: {
            alias_ids: ["/tarpon-springs-east-lake"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "tarpon-springs-east-lake",
            site_keywords: "tarpon-springs-east-lake",
            site_title: "tarpon-springs-east-lake",
            site_url: "tarpon-springs-east-lake",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [],
        },
        {
          _id: "/pinellas/palmharbor",
          _website: "beacon-media",
          name: " Palm Harbor, Safety Harbor & Oldsmar",
          inactive: false,
          ancestors: {
            default: ["/pinellas"],
          },
          parent: {
            default: "/pinellas",
          },
          _admin: {
            alias_ids: ["/ Palm Harbor, Safety Harbor & Oldsmar"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: " Palm Harbor, Safety Harbor & Oldsmar",
            site_description: " Palm Harbor, Safety Harbor & Oldsmar",
            site_keywords: " Palm Harbor, Safety Harbor & Oldsmar",
            site_title: " Palm Harbor, Safety Harbor & Oldsmar",
            site_url: " Palm Harbor, Safety Harbor & Oldsmar",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/pinellas/palmharbor/news",
              _website: "beacon-media",
              name: "News",
              inactive: false,
              ancestors: {
                default: ["/pinellas", "/pinellas/palmharbor"],
              },
              parent: {
                default: "/pinellas/palmharbor",
              },
              _admin: {
                alias_ids: ["/news"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "news",
                site_description: "news",
                site_keywords: "news",
                site_title: "news",
                site_url: "news",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
      ],
    },
    {
      _id: "/pasco",
      _website: "beacon-media",
      name: "Pasco",
      inactive: false,
      ancestors: {
        default: [],
      },
      parent: {
        default: "/",
      },
      _admin: {
        alias_ids: ["/pasco"],
      },
      advertising: {
        adbridg_kvp: {},
      },
      newsletters: {
        newsletter_article: null,
        newsletter_blurb: null,
        newsletter_headline: null,
        newsletter_id: null,
        newsletter_image: null,
        newsletter_section_front: null,
        newsletter_subheadline: null,
        newsletter_subscribers_only: "false",
      },
      promo: {
        house_promo_disable: "false",
        house_promo_image: null,
        house_promo_link: null,
      },
      site: {
        rotator_id: "LS3C4RBUZNG53ICFETDCDUEKBU",
        site_description: "pasco",
        site_keywords: "pasco",
        site_title: "pasco",
        site_url: "pasco",
      },
      site_topper: {
        site_logo_image: null,
      },
      node_type: "section",
      children: [
        {
          _id: "/pasco/wesley-chape",
          _website: "beacon-media",
          name: "Wesley Chapel",
          inactive: false,
          ancestors: {
            default: ["/pasco"],
          },
          parent: {
            default: "/pasco",
          },
          _admin: {
            alias_ids: ["/wesley-chape"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: "PYMJ3HFFZNCDPM5ZMFVNPADOIA",
            site_description: "wesley-chape",
            site_keywords: "wesley-chape",
            site_title: "wesley-chape",
            site_url: "wesley-chape",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/pasco/wesley-chape/home",
              _website: "beacon-media",
              name: "Home",
              inactive: false,
              ancestors: {
                default: ["/pasco", "/pasco/wesley-chape"],
              },
              parent: {
                default: "/pasco/wesley-chape",
              },
              _admin: {
                alias_ids: ["/home"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "home",
                site_keywords: "home",
                site_title: "home",
                site_url: "home",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
            {
              _id: "/pasco/wesley-chape/sports",
              _website: "beacon-media",
              name: "Sports",
              inactive: false,
              ancestors: {
                default: ["/pasco", "/pasco/wesley-chape"],
              },
              parent: {
                default: "/pasco/wesley-chape",
              },
              _admin: {
                alias_ids: ["/sports"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "sports",
                site_keywords: "sports",
                site_title: "sports",
                site_url: "sports",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
        {
          _id: "/pasco/land-o-lakes",
          _website: "beacon-media",
          name: "Land O’ Lakes",
          inactive: false,
          ancestors: {
            default: ["/pasco"],
          },
          parent: {
            default: "/pasco",
          },
          _admin: {
            alias_ids: ["/land-o-lakes"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: "QXKWCTZQKZBL3EQYKLZTC43SN4",
            site_description: "land-o-lakes",
            site_keywords: "land-o-lakes",
            site_title: "land-o-lakes",
            site_url: "land-o-lakes",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/pasco/land-o-lakes/home",
              _website: "beacon-media",
              name: "Home",
              inactive: false,
              ancestors: {
                default: ["/pasco", "/pasco/land-o-lakes"],
              },
              parent: {
                default: "/pasco/land-o-lakes",
              },
              _admin: {
                alias_ids: ["/home"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "home",
                site_description: "home",
                site_keywords: "home",
                site_title: "home",
                site_url: "home",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
        {
          _id: "/pasco/new-port-richey",
          _website: "beacon-media",
          name: "New Port Richey",
          inactive: false,
          ancestors: {
            default: ["/pasco"],
          },
          parent: {
            default: "/pasco",
          },
          _admin: {
            alias_ids: ["/new-port-richey"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "new-port-richey",
            site_keywords: "new-port-richey",
            site_title: "new-port-richey",
            site_url: "new-port-richey",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/pasco/new-port-richey/news",
              _website: "beacon-media",
              name: "News",
              inactive: false,
              ancestors: {
                default: ["/pasco", "/pasco/new-port-richey"],
              },
              parent: {
                default: "/pasco/new-port-richey",
              },
              _admin: {
                alias_ids: ["/news"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "news",
                site_description: "news",
                site_keywords: "news",
                site_title: "news",
                site_url: "news",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
        {
          _id: "/pasco/port-richey",
          _website: "beacon-media",
          name: "Port Richey",
          inactive: false,
          ancestors: {
            default: ["/pasco"],
          },
          parent: {
            default: "/pasco",
          },
          _admin: {
            alias_ids: ["/port-richey"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "port-richey",
            site_keywords: "port-richey",
            site_title: "port-richey",
            site_url: "port-richey",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/pasco/port-richey/business",
              _website: "beacon-media",
              name: "Business",
              inactive: false,
              ancestors: {
                default: ["/pasco", "/pasco/port-richey"],
              },
              parent: {
                default: "/pasco/port-richey",
              },
              _admin: {
                alias_ids: ["/business"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "business",
                site_description: "business",
                site_keywords: "business",
                site_title: "business",
                site_url: "business",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
      ],
    },
    {
      _id: "/hillsborough",
      _website: "beacon-media",
      name: "Hillsborough",
      inactive: false,
      ancestors: {
        default: [],
      },
      parent: {
        default: "/",
      },
      _admin: {
        alias_ids: ["/hillsborough"],
      },
      advertising: {
        adbridg_kvp: {},
      },
      newsletters: {
        newsletter_article: null,
        newsletter_blurb: null,
        newsletter_headline: null,
        newsletter_id: null,
        newsletter_image: null,
        newsletter_section_front: null,
        newsletter_subheadline: null,
        newsletter_subscribers_only: "false",
      },
      promo: {
        house_promo_disable: "false",
        house_promo_image: null,
        house_promo_link: null,
      },
      site: {
        rotator_id: "VOTNQH2OA5EU3HDVYXJ5EHS77M",
        site_description: "hillsborough",
        site_keywords: "hillsborough",
        site_title: "hillsborough",
        site_url: "/hillsborough",
      },
      site_topper: {
        site_logo_image: null,
      },
      node_type: "section",
      children: [
        {
          _id: "/hillsborough/centrotampa",
          _website: "beacon-media",
          name: "CENTRO Tampa",
          inactive: false,
          ancestors: {
            default: ["/hillsborough"],
          },
          parent: {
            default: "/hillsborough",
          },
          _admin: {
            alias_ids: ["/centrotampa"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: "centrotampa",
            site_description: "centrotampa",
            site_keywords: "centrotampa",
            site_title: "centrotampa",
            site_url: "centrotampa",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/hillsborough/centrotampa/politics",
              _website: "beacon-media",
              name: "Politics",
              inactive: false,
              ancestors: {
                default: ["/hillsborough", "/hillsborough/centrotampa"],
              },
              parent: {
                default: "/hillsborough/centrotampa",
              },
              _admin: {
                alias_ids: ["/politics"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "politics",
                site_description: "politics",
                site_keywords: "politics",
                site_title: "politics",
                site_url: "politics",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
            {
              _id: "/hillsborough/centrotampa/health",
              _website: "beacon-media",
              name: "health",
              inactive: false,
              ancestors: {
                default: ["/hillsborough", "/hillsborough/centrotampa"],
              },
              parent: {
                default: "/hillsborough/centrotampa",
              },
              _admin: {
                alias_ids: ["/health"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "health",
                site_description: "health",
                site_keywords: "health",
                site_title: "health",
                site_url: "health",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
            {
              _id: "/hillsborough/centrotampa/lifeandculture",
              _website: "beacon-media",
              name: "Life & Culture",
              inactive: false,
              ancestors: {
                default: ["/hillsborough", "/hillsborough/centrotampa"],
              },
              parent: {
                default: "/hillsborough/centrotampa",
              },
              _admin: {
                alias_ids: ["/life&culture"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "life&culture",
                site_description: "life&culture",
                site_keywords: "life&culture",
                site_title: "life&culture",
                site_url: "life&culture",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
        {
          _id: "/hillsborough/carrollwood-westchase-citrus-park",
          _website: "beacon-media",
          name: "Carrollwood, Westchase & Citrus Park",
          inactive: false,
          ancestors: {
            default: ["/hillsborough"],
          },
          parent: {
            default: "/hillsborough",
          },
          _admin: {
            alias_ids: ["/carrollwood-westchase-citrus-park"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: "NFBTHLYYUZGXNFQXW62OWMWA4E",
            site_description: "carrollwood-westchase-citrus-park",
            site_keywords: "carrollwood-westchase-citrus-park",
            site_title: "carrollwood-westchase-citrus-park",
            site_url: "carrollwood-westchase-citrus-park",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/hillsborough/carrollwood-westchase-citrus-park/life-culture",
              _website: "beacon-media",
              name: "Life & Culture",
              inactive: false,
              ancestors: {
                default: [
                  "/hillsborough",
                  "/hillsborough/carrollwood-westchase-citrus-park",
                ],
              },
              parent: {
                default: "/hillsborough/carrollwood-westchase-citrus-park",
              },
              _admin: {
                alias_ids: ["/life&culture"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "life&culture",
                site_keywords: "life&culture",
                site_title: "life&culture",
                site_url: "life&culture",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
            {
              _id: "/hillsborough/carrollwood-westchase-citrus-park/politics",
              _website: "beacon-media",
              name: "Politics",
              inactive: false,
              ancestors: {
                default: [
                  "/hillsborough",
                  "/hillsborough/carrollwood-westchase-citrus-park",
                ],
              },
              parent: {
                default: "/hillsborough/carrollwood-westchase-citrus-park",
              },
              _admin: {
                alias_ids: ["/politics"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "politics",
                site_keywords: "politics",
                site_title: "politics",
                site_url: "politics",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
            {
              _id: "/hillsborough/carrollwood-westchase-citrus-park/health",
              _website: "beacon-media",
              name: "Health",
              inactive: false,
              ancestors: {
                default: [
                  "/hillsborough",
                  "/hillsborough/carrollwood-westchase-citrus-park",
                ],
              },
              parent: {
                default: "/hillsborough/carrollwood-westchase-citrus-park",
              },
              _admin: {
                alias_ids: ["/health"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "health",
                site_keywords: "health",
                site_title: "health",
                site_url: "health",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
        {
          _id: "/hillsborough/new-tampa-temple-terrace",
          _website: "beacon-media",
          name: "New Tampa & Temple Terrace",
          inactive: false,
          ancestors: {
            default: ["/hillsborough"],
          },
          parent: {
            default: "/hillsborough",
          },
          _admin: {
            alias_ids: ["/new-tampa-temple-terrace"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "new-tampa-temple-terrace",
            site_keywords: "new-tampa-temple-terrace",
            site_title: "new-tampa-temple-terrace",
            site_url: "new-tampa-temple-terrace",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/hillsborough/new-tampa-temple-terrace/news",
              _website: "beacon-media",
              name: "News",
              inactive: false,
              ancestors: {
                default: [
                  "/hillsborough",
                  "/hillsborough/new-tampa-temple-terrace",
                ],
              },
              parent: {
                default: "/hillsborough/new-tampa-temple-terrace",
              },
              _admin: {
                alias_ids: ["/news"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "news",
                site_description: "news",
                site_keywords: "news",
                site_title: "news",
                site_url: "news",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
      ],
    },
    {
      _id: "/hernando",
      _website: "beacon-media",
      name: "Hernando",
      inactive: false,
      ancestors: {
        default: [],
      },
      parent: {
        default: "/",
      },
      _admin: {
        alias_ids: ["/hernando"],
      },
      advertising: {
        adbridg_kvp: {},
      },
      newsletters: {
        newsletter_article: null,
        newsletter_blurb: null,
        newsletter_headline: null,
        newsletter_id: null,
        newsletter_image: null,
        newsletter_section_front: null,
        newsletter_subheadline: null,
        newsletter_subscribers_only: "false",
      },
      promo: {
        house_promo_disable: "false",
        house_promo_image: null,
        house_promo_link: null,
      },
      site: {
        rotator_id: "OQO2SUIWHND2VNKKWUDU4ELL5U",
        site_description: "hernando",
        site_keywords: "hernando",
        site_title: "hernando",
        site_url: "hernando",
      },
      site_topper: {
        site_logo_image: null,
      },
      node_type: "section",
      children: [
        {
          _id: "/hernando/wesley",
          _website: "beacon-media",
          name: "wesley",
          inactive: false,
          ancestors: {
            default: ["/hernando"],
          },
          parent: {
            default: "/hernando",
          },
          _admin: {
            alias_ids: ["/wesley"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "wesley",
            site_keywords: "wesley",
            site_title: "wesley",
            site_url: "wesley",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/hernando/wesley/sports",
              _website: "beacon-media",
              name: "Sports",
              inactive: false,
              ancestors: {
                default: ["/hernando", "/hernando/wesley"],
              },
              parent: {
                default: "/hernando/wesley",
              },
              _admin: {
                alias_ids: ["/sports"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "sports",
                site_keywords: "sports",
                site_title: "sports",
                site_url: "sports",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
        {
          _id: "/hernando/springhill",
          _website: "beacon-media",
          name: "Spring Hill",
          inactive: false,
          ancestors: {
            default: ["/hernando"],
          },
          parent: {
            default: "/hernando",
          },
          _admin: {
            alias_ids: ["/springhill"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "springhill",
            site_keywords: "springhill",
            site_title: "springhill",
            site_url: "springhill",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/hernando/springhill/lifeandculture",
              _website: "beacon-media",
              name: "Life&Culture",
              inactive: false,
              ancestors: {
                default: ["/hernando", "/hernando/springhill"],
              },
              parent: {
                default: "/hernando/springhill",
              },
              _admin: {
                alias_ids: ["/life&culture"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: null,
                site_description: "life&culture",
                site_keywords: "life&culture",
                site_title: "life&culture",
                site_url: "life&culture",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
            {
              _id: "/hernando/springhill/politics",
              _website: "beacon-media",
              name: "Politics",
              inactive: false,
              ancestors: {
                default: ["/hernando", "/hernando/springhill"],
              },
              parent: {
                default: "/hernando/springhill",
              },
              _admin: {
                alias_ids: ["/politics"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "politics",
                site_description: "politics",
                site_keywords: "politics",
                site_title: "politics",
                site_url: "politics",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
        {
          _id: "/hernando/brooksville",
          _website: "beacon-media",
          name: "Brooksville",
          inactive: false,
          ancestors: {
            default: ["/hernando"],
          },
          parent: {
            default: "/hernando",
          },
          _admin: {
            alias_ids: ["/brooksville"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "brooksville",
            site_keywords: "brooksville",
            site_title: "brooksville",
            site_url: "brooksville",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [
            {
              _id: "/hernando/brooksville/public",
              _website: "beacon-media",
              name: "Public",
              inactive: false,
              ancestors: {
                default: ["/hernando", "/hernando/brooksville"],
              },
              parent: {
                default: "/hernando/brooksville",
              },
              _admin: {
                alias_ids: ["/public"],
              },
              advertising: {
                adbridg_kvp: {},
              },
              newsletters: {
                newsletter_article: null,
                newsletter_blurb: null,
                newsletter_headline: null,
                newsletter_id: null,
                newsletter_image: null,
                newsletter_section_front: null,
                newsletter_subheadline: null,
                newsletter_subscribers_only: "false",
              },
              promo: {
                house_promo_disable: "false",
                house_promo_image: null,
                house_promo_link: null,
              },
              site: {
                rotator_id: "public",
                site_description: "public",
                site_keywords: "public",
                site_title: "public",
                site_url: "public",
              },
              site_topper: {
                site_logo_image: null,
              },
              node_type: "section",
              children: [],
            },
          ],
        },
      ],
    },
    {
      _id: "/beaconbites",
      _website: "beacon-media",
      name: "Beacon Bites",
      inactive: false,
      ancestors: {
        default: [],
      },
      parent: {
        default: "/",
      },
      _admin: {
        alias_ids: ["/beacon-bites"],
      },
      advertising: {
        adbridg_kvp: {},
      },
      newsletters: {
        newsletter_article: null,
        newsletter_blurb: null,
        newsletter_headline: null,
        newsletter_id: null,
        newsletter_image: null,
        newsletter_section_front: null,
        newsletter_subheadline: null,
        newsletter_subscribers_only: "false",
      },
      promo: {
        house_promo_disable: "false",
        house_promo_image: null,
        house_promo_link: null,
      },
      site: {
        rotator_id: null,
        site_description: "beacon-bites",
        site_keywords: "beacon-bites",
        site_title: "beacon-bites",
        site_url: "beacon-bites",
      },
      site_topper: {
        site_logo_image: null,
      },
      node_type: "section",
      children: [
        {
          _id: "/beaconbites/business",
          _website: "beacon-media",
          name: "Business",
          inactive: false,
          ancestors: {
            default: ["/beaconbites"],
          },
          parent: {
            default: "/beaconbites",
          },
          _admin: {
            alias_ids: ["/business"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "business",
            site_keywords: "business",
            site_title: "business",
            site_url: "business",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [],
        },
        {
          _id: "/beaconbites/science",
          _website: "beacon-media",
          name: "Science",
          inactive: false,
          ancestors: {
            default: ["/beaconbites"],
          },
          parent: {
            default: "/beaconbites",
          },
          _admin: {
            alias_ids: ["/science"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: "science",
            site_description: "science",
            site_keywords: "science",
            site_title: "science",
            site_url: "science",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [],
        },
        {
          _id: "/beaconbites/entertainment",
          _website: "beacon-media",
          name: "Entertainment",
          inactive: false,
          ancestors: {
            default: ["/beaconbites"],
          },
          parent: {
            default: "/beaconbites",
          },
          _admin: {
            alias_ids: ["/entertainment"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "entertainment",
            site_keywords: "entertainment",
            site_title: "entertainment",
            site_url: "entertainment",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [],
        },
      ],
    },
    {
      _id: "/ae",
      _website: "beacon-media",
      name: "A&E",
      inactive: false,
      ancestors: {
        default: [],
      },
      parent: {
        default: "/",
      },
      _admin: {
        alias_ids: ["/a&e"],
      },
      advertising: {
        adbridg_kvp: {},
      },
      newsletters: {
        newsletter_article: null,
        newsletter_blurb: null,
        newsletter_headline: null,
        newsletter_id: null,
        newsletter_image: null,
        newsletter_section_front: null,
        newsletter_subheadline: null,
        newsletter_subscribers_only: "false",
      },
      promo: {
        house_promo_disable: "false",
        house_promo_image: null,
        house_promo_link: null,
      },
      site: {
        rotator_id: null,
        site_description: "A&E",
        site_keywords: "A&E",
        site_title: "A&E",
        site_url: "/a&e",
      },
      site_topper: {
        site_logo_image: null,
      },
      node_type: "section",
      children: [
        {
          _id: "/ae/music",
          _website: "beacon-media",
          name: "Music",
          inactive: false,
          ancestors: {
            default: ["/ae"],
          },
          parent: {
            default: "/ae",
          },
          _admin: {
            alias_ids: ["/music"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "music",
            site_keywords: "music",
            site_title: "music",
            site_url: "music",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [],
        },
        {
          _id: "/ae/entertainment",
          _website: "beacon-media",
          name: "Entertainment",
          inactive: false,
          ancestors: {
            default: ["/ae"],
          },
          parent: {
            default: "/ae",
          },
          _admin: {
            alias_ids: ["/entertainment"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "entertainment",
            site_keywords: "entertainment",
            site_title: "entertainment",
            site_url: "entertainment",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [],
        },
        {
          _id: "/ae/arts",
          _website: "beacon-media",
          name: "Arts",
          inactive: false,
          ancestors: {
            default: ["/ae"],
          },
          parent: {
            default: "/ae",
          },
          _admin: {
            alias_ids: ["/arts"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "arts",
            site_keywords: "arts",
            site_title: "arts",
            site_url: "arts",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [],
        },
      ],
    },
    {
      _id: "/foodmatters",
      _website: "beacon-media",
      name: "Food Matters",
      inactive: false,
      ancestors: {
        default: [],
      },
      parent: {
        default: "/",
      },
      _admin: {
        alias_ids: ["/food matters"],
      },
      advertising: {
        adbridg_kvp: {},
      },
      newsletters: {
        newsletter_article: null,
        newsletter_blurb: null,
        newsletter_headline: null,
        newsletter_id: null,
        newsletter_image: null,
        newsletter_section_front: null,
        newsletter_subheadline: null,
        newsletter_subscribers_only: "false",
      },
      promo: {
        house_promo_disable: "false",
        house_promo_image: null,
        house_promo_link: null,
      },
      site: {
        rotator_id: null,
        site_description: "food matters",
        site_keywords: "food matters",
        site_title: "food matters",
        site_url: "food matters",
      },
      site_topper: {
        site_logo_image: null,
      },
      node_type: "section",
      children: [
        {
          _id: "/foodmatters/chickenpasta",
          _website: "beacon-media",
          name: "Chicken Pasta",
          inactive: false,
          ancestors: {
            default: ["/foodmatters"],
          },
          parent: {
            default: "/foodmatters",
          },
          _admin: {
            alias_ids: ["/chickenpasta"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "chicken pasta",
            site_keywords: "chicken pasta",
            site_title: "chicken pasta",
            site_url: "chicken pasta",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [],
        },
        {
          _id: "/foodmatters/burger",
          _website: "beacon-media",
          name: "Burger",
          inactive: false,
          ancestors: {
            default: ["/foodmatters"],
          },
          parent: {
            default: "/foodmatters",
          },
          _admin: {
            alias_ids: ["/burger"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "burger",
            site_keywords: "burger",
            site_title: "burger",
            site_url: "burger",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [],
        },
        {
          _id: "/foodmatters/pasta",
          _website: "beacon-media",
          name: "Pasta",
          inactive: false,
          ancestors: {
            default: ["/foodmatters"],
          },
          parent: {
            default: "/foodmatters",
          },
          _admin: {
            alias_ids: ["/pasta"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: null,
            site_description: "pasta",
            site_keywords: "pasta",
            site_title: "pasta",
            site_url: "pasta",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [],
        },
        {
          _id: "/foodmatters/avocada",
          _website: "beacon-media",
          name: "Avocada",
          inactive: false,
          ancestors: {
            default: ["/foodmatters"],
          },
          parent: {
            default: "/foodmatters",
          },
          _admin: {
            alias_ids: ["/avocada"],
          },
          advertising: {
            adbridg_kvp: {},
          },
          newsletters: {
            newsletter_article: null,
            newsletter_blurb: null,
            newsletter_headline: null,
            newsletter_id: null,
            newsletter_image: null,
            newsletter_section_front: null,
            newsletter_subheadline: null,
            newsletter_subscribers_only: "false",
          },
          promo: {
            house_promo_disable: "false",
            house_promo_image: null,
            house_promo_link: null,
          },
          site: {
            rotator_id: "avocada",
            site_description: "avocada",
            site_keywords: "avocada",
            site_title: "avocada",
            site_url: "avocada",
          },
          site_topper: {
            site_logo_image: null,
          },
          node_type: "section",
          children: [],
        },
      ],
    },
    {
      _id: "/photo",
      _website: "beacon-media",
      name: "Photo",
      inactive: false,
      ancestors: {
        default: [],
      },
      parent: {
        default: "/",
      },
      _admin: {
        alias_ids: ["/photo"],
      },
      advertising: {
        adbridg_kvp: {},
      },
      newsletters: {
        newsletter_article: null,
        newsletter_blurb: null,
        newsletter_headline: null,
        newsletter_id: null,
        newsletter_image: null,
        newsletter_section_front: null,
        newsletter_subheadline: null,
        newsletter_subscribers_only: "false",
      },
      promo: {
        house_promo_disable: "false",
        house_promo_image: null,
        house_promo_link: null,
      },
      site: {
        rotator_id: null,
        site_description: "photo",
        site_keywords: "photo",
        site_title: "photo",
        site_url: "photo",
      },
      site_topper: {
        site_logo_image: null,
      },
      node_type: "section",
      children: [],
    },
    {
      _id: "/latestnews",
      _website: "beacon-media",
      name: "Latest News",
      inactive: false,
      ancestors: {
        default: [],
      },
      parent: {
        default: "/",
      },
      _admin: {
        alias_ids: ["/latestnews"],
      },
      advertising: {
        adbridg_kvp: {},
      },
      newsletters: {
        newsletter_article: null,
        newsletter_blurb: null,
        newsletter_headline: null,
        newsletter_id: null,
        newsletter_image: null,
        newsletter_section_front: null,
        newsletter_subheadline: null,
        newsletter_subscribers_only: "false",
      },
      promo: {
        house_promo_disable: "false",
        house_promo_image: null,
        house_promo_link: null,
      },
      site: {
        rotator_id: null,
        site_description: "latestnews",
        site_keywords: "latestnews",
        site_title: "latestnews",
        site_url: "latestnews",
      },
      site_topper: {
        site_logo_image: null,
      },
      node_type: "section",
      children: [],
    },
  ],
};
