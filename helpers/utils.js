import { ENVIRONMENT } from "fusion:environment";
import { sections } from "~/config/section-data";

export const formatToDayLabel = (isoDate) => {
  const date = new Date(isoDate);
  const today = new Date();

  // Normalize time (ignore hours/minutes/seconds)
  date.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  // Calculate difference in days
  const msInOneDay = 1000 * 60 * 60 * 24;
  const diffInDays = Math.round((today - date) / msInOneDay);

  if (diffInDays === 0) return "Today";
  if (diffInDays === 1) return "Yesterday";
  if (diffInDays >= 7 && diffInDays < 14) return "One week ago";
  if (diffInDays > 1 && diffInDays < 7) return `${diffInDays} days ago`;
  return date.toLocaleDateString("en-US", { weekday: "long" });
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
  let name = getPathName(requestUri);
  const filtered = sections.children?.find(
    (item) => item.name?.toLowerCase() === name.toLowerCase()
  );
  return filtered?.site?.rotator_id;
};
export function findPublicationUrlByName(targetName) {
  for (const section of sections) {
    if (section.publication) {
      for (const pub of section.publication) {
        if (pub.name === targetName) {
          return pub.url;
        }
      }
    }
  }
  return null; // if not found
}

/**
 * Extracts publication and category from the URL path.
 * - In sandbox/localhost, looks after '/pf'.
 * - In production, looks after the base URL.
 * Returns { publication, category } or null if not enough segments.
 */
export function getPublicationAndCategoryFromUrl() {
  let path = window.location.pathname;
  let segments;

  if (ENVIRONMENT === "tbt-sandbox-2a693e6d" || ENVIRONMENT === "localhost") {
    // Remove leading /pf if present
    segments = path.replace(/^\/pf\//, "").split("/").filter(Boolean);
  } else {
    // Production: just split after leading slash
    segments = path.replace(/^\//, "").split("/").filter(Boolean);
  }

  if (segments.length >= 2) {
    return {
      publication: segments[1],
      category: segments[2] || null,
    };
  }
  return null;
}
