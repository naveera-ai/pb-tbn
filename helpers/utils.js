import { ENVIRONMENT, ARC_MX_ID } from "fusion:environment";
import { socialLinksBasedOnPublication, sections } from "~/config/section-data";

export const formatToDayLabel = (date, year) => {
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
  if (updateDate.getFullYear() !== currentDate.getFullYear() || year) {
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
  if (text.length <= charLimit) return text;
  let truncated = text.slice(0, charLimit);
  const lastSpaceIndex = truncated.lastIndexOf(" ");
  if (lastSpaceIndex > 0) {
    truncated = truncated.slice(0, lastSpaceIndex);
  }
  return truncated + " ...";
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

export const handleRedirect = (url, path) => {
  const newUrl = generatePath(path);
  if (typeof window !== "undefined" && typeof sessionStorage !== "undefined") {
    sessionStorage.setItem("previousUrl", url);
  }
  window.location.href = newUrl;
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
  return match.length > 0 ? path.replace(/\/$/, "") : "";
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
  const filtered = findNodeBySiteUrl(sections, name);
  return filtered?.site?.rotator_id;
};

/**
 * Extracts publication and category from the URL path.
 * - In sandbox/localhost, looks after '/pf'.
 * - In production, looks after the base URL.
 * Returns { publication, category } or null if not enough segments.
 */
export function getPublicationAndCategoryFromUrl(requestUri, isArticle) {
  let path;
  if (requestUri) path = requestUri.split("?")[0];
  if (!path) return null; // Guard: if path is undefined/null, return null
  if (isArticle) path = sessionStorage.getItem("previousUrl") || "/";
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
  const mxId = ARC_MX_ID || "2a693e6d";

  if (url && url.includes("?")) {
    return `${url}&mxId=${mxId}`;
  } else if (url) {
    return `${url}?mxId=${mxId}`;
  }
  return url;
}
export function getSocialLinks(publication = "") {
  if (!publication) return null;

  const formattedPub = publication.toLowerCase().trim();

  const found = socialLinksBasedOnPublication.find(
    (item) => item.name.toLowerCase().trim() === formattedPub
  );

  return found || null;
}

export function findNodeBySiteUrl(node, target) {
  if (node?._id && node?._id === target.replace(/\/$/, "")) {
    return node;
  }

  if (node?.children && node?.children.length > 0) {
    for (const child of node?.children) {
      const found = findNodeBySiteUrl(child, target);
      if (found) return found;
    }
  }

  return null;
}

export function findByUrl(sections, path) {
  for (const section of sections) {
    if (section.url === path) return section;

    if (section.publication) {
      for (const pub of section.publication) {
        if (pub.url === path) return pub;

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

export const getFileExtension = (filePath) => {
  const regex = /(?:\.([^.]+))?$/;
  const extension = regex.exec(filePath)[1];
  return extension || undefined;
};

export const getBusinessIds = (node, session) => {
  let result = [];

  if (node._id && node._id.includes(session)) {
    result.push(node._id);
  }

  if (Array.isArray(node.children)) {
    node.children.forEach((child) => {
      result = result.concat(getBusinessIds(child, session));
    });
  }

  return result;
};

export const imageSizes = [
  { height: 180, width: 320 },
  { height: 240, width: 425 },
  { isDefault: true, height: 316, width: 562 },
  { height: 414, width: 736 },
  { height: "100%", width: 736 },
];

export const getImageValues = (item) => {
  return (
    item?.promo_items?.basic ||
    item?.promo_items?.gallery?.promo_items?.basic ||
    item?.promo_items?.gallery?.promo_items?.social ||
    item?.promo_items?.social ||
    item?.promo_items?.override ||
    ""
  );
};

export const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i;
export const getPublicationDetails = (url) => {
  if (!url) return null;

  for (const section of sections) {
    if (section && section.url === url) {
      return Array.isArray(section.publication)
        ? section.publication.map((pub) => pub.name)
        : null;
    }

    for (const pub of section.publication) {
      if (pub && pub.url === url) {
        return [pub.name];
      }
    }
  }

  return null; // not found
};

export const getFieldsDetails = (publication = "") => {
  const fields = [
    "credits",
    "content_elements",
    "headlines",
    "description",
    "subheadlines",
    "display_date",
    "publish_date",
    "canonical_url",
    "_id",
    "websites",
    "taxonomy",
    "promo_items",
  ].join(",");
  return fields;
};
