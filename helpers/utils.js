import { ENVIRONMENT } from "fusion:environment";
import { useFusionContext } from "fusion:context";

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

export const getFullPath = () => {
  const { requestUri } = useFusionContext();
  const path = requestUri?.split("?")[0] || "";
  const match = path
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .filter(Boolean);
  console.log("getFullPath", match);
  return match.length > 0 ? path : "";
};

export const getPathName = () => {
  const { requestUri } = useFusionContext();
  const path = requestUri?.split("?")[0] || "/";
  const match = path
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .filter(Boolean);
  const name = match[match.length - 1];
  return name;
};

export const getRotatorId = (sections) => {
  let name = getPathName();
  const filtered = sections.children?.find(
    (item) => item.name?.toLowerCase() === name.toLowerCase()
  );
  return filtered?.site?.rotator_id;
};
