import { ENVIRONMENT, ARC_MX_ID } from "fusion:environment";
import { socialLinksBasedOnPublication, sections } from "~/config/section-data";
import friendlyURL from "../components/global/images/basic-image-v2/_helpers";
import { RESIZER_URL, RESIZER_TOKEN_VERSION } from "fusion:environment";

export const formatToDayLabel = (date, year) => {
  if (!date) return null;
  const updateDate = new Date(date);
  const currentDate = new Date();
  const diff = Math.round(
    (currentDate.getTime() - updateDate.getTime()) / (60 * 1000),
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
  const details = data?.taxonomy?.primary_section?.parent?.default;
  if (!details || typeof details !== "string") return "";
  const detailsArray = details.split("/").filter(Boolean);
  if (detailsArray.length < 2) return "";
  const segment = `/${detailsArray[0]}/${detailsArray[1]}`;
  if (!segment || segment === "//") return "";

  const publications = sections
    .flatMap((section) =>
      Array.isArray(section.publication)
        ? section.publication.map((pub) => ({ [pub.url]: pub.name }))
        : [],
    )
    .reduce((acc, curr) => ({ ...acc, ...curr }), {});

  const publicationName = publications[segment];
  const allowedSegments = [
    "St. Petersburg",
    "Seminole & Beaches",
    "Belleair & Largo",
    "Clearwater & Dunedin",
    "Tarpon Springs & East Lake",
    "Palm Harbor, Safety Harbor & Oldsmar",
    "Land O’ Lakes",
    "Wesley Chapel",
    "New Port Richey",
    "Port Richey",
    "Carrollwood, Westchase & Citrus Park",
    "New Tampa & Temple Terrace",
    "Spring Hill",
    "Brooksville",
  ];

  if (publicationName && allowedSegments.includes(publicationName)) {
    return publicationName
      .replace(/,/g, "|")
      .replace(/&/g, "|")
      .split("|")
      .map((part) => part.trim().replace(/\b\w/g, (c) => c.toUpperCase()))
      .join(" | ")
      .replace("St Petersburg", "St. Petersburg")
      .replace("Land O Lakes", "Land O’ Lakes");
  }

  return publicationName;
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
  const isSandboxOrLocal =
    ENVIRONMENT === `tbt-sandbox-${ARC_MX_ID}` || ENVIRONMENT === "localhost";
  const basePath = isSandboxOrLocal ? "/pf" : "";

  // Split path into base and query if present
  const [purePath, query] = path.split("?");
  const formattedPath = purePath.replace(/\/$/, "") + "/";
  const connector = query ? "&" : "?";
  const existingQuery = query ? `?${query}` : "";

  if (ENVIRONMENT === "localhost") {
    const finalPath = `${basePath}${formattedPath}${existingQuery}`;
    const devParams = `_website=beacon-media&mxId=00000000`;
    return finalPath.includes("?") ? `${finalPath}&${devParams}` : `${finalPath}?${devParams}`;
  }

  return `${basePath}${formattedPath}${existingQuery}`;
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

  let segments = path.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);

  // Skip 'pf' segment in local development
  if (segments[0] === "pf") {
    segments = segments.slice(1);
  }

  if (segments.length >= 2) {
    return {
      county: segments[0],
      publication: segments[1],
      category: segments[2] || null,
    };
  }
  return null;
}

export const normalizePath = (path = "") => {
  if (!path) return "";

  let pathname = path.split("?")[0];

  // If it's an absolute URL, extract the pathname
  if (pathname.includes("://")) {
    try {
      pathname = new URL(pathname).pathname;
    } catch (e) {
      // Fallback: manually strip protocol and domain
      pathname = pathname.replace(/^https?:\/\/[^\/]+/, "");
    }
  }

  // Ensure leading slash
  if (!pathname.startsWith("/")) pathname = "/" + pathname;

  // Remove trailing slashes
  let cleanPath = pathname.replace(/\/+$/, "");

  // Ensure the base is still "/" if we stripped everything
  if (cleanPath === "") cleanPath = "/";

  // Remove /pf prefix if present
  if (cleanPath.startsWith("/pf/")) {
    return cleanPath.replace(/^\/pf/, "");
  } else if (cleanPath === "/pf") {
    return "/";
  }

  return cleanPath;
};
export const isItemActive = (itemUrl, currentPath, publicationUrl = "") => {
  if (!currentPath || !itemUrl) return false;

  const [pureItem, itemQuery] = itemUrl.split("?");
  const cleanCurrent = normalizePath(currentPath || "");
  const cleanItem = normalizePath(pureItem || "");
  const publicationBasePath = normalizePath(publicationUrl || "");

  // If this item has a specific query parameter (like ?category=news), 
  // it's only active if the current URL contains that exact query.
  if (itemQuery) {
    const queryRegex = new RegExp(`([?&])${itemQuery}(&|$)`);
    return (
      cleanCurrent === cleanItem &&
      (queryRegex.test(currentPath || "") ||
        (typeof window !== "undefined" && queryRegex.test(window.location.search)))
    );
  }

  // Highlight Home only if we are on the base page AND no special category query is present.
  if (publicationBasePath && cleanItem === publicationBasePath) {
    const isOnBasePage = cleanCurrent === publicationBasePath;
    const queryRegex = /([?&])category=news(&|$)/;
    const hasCategoryQuery = queryRegex.test(currentPath || "") ||
      (typeof window !== "undefined" && queryRegex.test(window.location.search));

    return isOnBasePage && !hasCategoryQuery;
  }

  return (
    cleanCurrent === cleanItem ||
    cleanCurrent.startsWith(cleanItem + "/")
  );
};

export function bindMxIdwithUrl(url) {
  const mxId = ARC_MX_ID || "";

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
    (item) => item.name.toLowerCase().trim() === formattedPub,
  );

  return found || null;
}

export function findNodeBySiteUrl(node, target) {
  if (node?._id && target && node?._id === target.replace(/\/$/, "")) {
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
  const normPath = normalizePath(path);
  for (const section of sections) {
    if (normalizePath(section.url) === normPath) return section;

    if (section.publication) {
      for (const pub of section.publication) {
        if (normalizePath(pub.url) === normPath) return pub;

        if (pub.category) {
          for (const cat of pub.category) {
            if (normalizePath(cat.url) === normPath) return cat;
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

export const getV2ImageUrl = (imageData) => {
  const {
    classnames = undefined,
    displayCaption = false,
    externalImage = false,
    fallbackSrc,
    imageObject = {},
    imageSizes = [],
    publishDate = undefined,
    published = false,
    style = { cursor: "pointer" },
    onClick = null,
  } = imageData;

  const altText =
    imageObject?.alt_text ||
    imageObject?.caption ||
    imageObject?.subtitle ||
    "Tampa Bay Times";

  const focal_point = imageObject?.additional_properties?.focal_point || false;
  const focalPoint =
    focal_point && focal_point.min[0] && focal_point.min[1]
      ? {
        x: focal_point.min[0],
        y: focal_point.min[1],
      }
      : {};
  const hasFocalPoint = Object.keys(focalPoint).length !== 0;

  const imageID = externalImage ? imageObject?.url : imageObject?._id;
  const seoFilename = friendlyURL(altText) ? `${friendlyURL(altText)}-` : "";
  // Isolate the file extension.
  const fileExtension = getFileExtension(notLodashGet(imageObject, "url"));

  // Build base URL to resized image.
  const baseURL = externalImage
    ? `${RESIZER_URL}/${encodeURIComponent(imageObject.url)}`
    : `${RESIZER_URL}/${seoFilename}${imageID}.${fileExtension}`;
  const orientation =
    imageObject?.height >= imageObject?.width ? "portrait" : "landscape";
  const defaultImage = {};
  let auth;
  const rtv = parseInt(RESIZER_TOKEN_VERSION, 10);
  auth = imageObject?.auth?.[rtv] || undefined;
  const sources = imageSizes.map((s, i, a) => {
    // Build query parameters
    const qpA = [];
    qpA.push(`auth=${auth}`);
    if (s.height) {
      qpA.push(`height=${s.height}`);
    }
    if (s.width) {
      qpA.push(`width=${s.width}`);
    }

    // * * * START: DETERMINE CROP TYPE * * *
    // If there is a height, a width, and the imageObject contains a focal_point but is not portrait, then make the image "focal crop".
    // https://docs.arcxp.com/alc/en/resizer-v2-how-to-transform-images?sys_kb_id=f908b538c3a8c2101fe095ff0501319e&id=kb_article_view&spa=1#mcetoc_1gpvjf9vbaa
    if (s.height && s.width && hasFocalPoint && orientation === "landscape") {
      qpA.push(`focal=${focalPoint?.x},${focalPoint?.y}`);
    }
    // If there is a height, a width, no focal point and orientation is landscape, make the image "smart crop".
    // https://docs.arcxp.com/alc/en/resizer-v2-how-to-transform-images?sys_kb_id=6b61971547923150eee38788436d43da&id=kb_article_view&spa=1#mcetoc_1gpvjf9vbab
    if (s.height && s.width && !hasFocalPoint && orientation === "landscape") {
      qpA.push(`smart=true`);
    }
    // If there is a height, a width, and orientation is portrait (regardless of focal point), make the image "fitFill".
    // https://docs.arcxp.com/alc/en/resizer-v2-how-to-transform-images?sys_kb_id=f908b538c3a8c2101fe095ff0501319e&id=kb_article_view&spa=1#mcetoc_1gpvjf9vba8
    if (s.height && s.width && orientation === "portrait") {
      qpA.push(`fitfill=true`);
    }

    // If none of the above apply, the image will resize in its original aspect ratio without cropping.
    // * * * END: DETERMINE CROP TYPE * * *

    // Define default image.
    if (s.isDefault) {
      defaultImage.url = `${baseURL}?${qpA.join("&")}`;
      defaultImage.height = s.height;
      defaultImage.width = s.width;
    }

    let media;
    if (s?.media) {
      // eslint-disable-next-line prefer-destructuring
      media = s.media;
    } else if (i === 0) {
      // If you're on the first iteration of the map function...
      media = `(max-width: ${s.width}px)`;
    } else if (i === a.length - 1) {
      // If you're on the last iteration of the map function...
      media = `(max-width: ${a[i - 1].width + 1}px)`;
    } else {
      // Everything in between...
      media = `(min-width: ${a[i - 1].width + 1}px) and (max-width: ${s.width
        }px)`;
    }
    return {
      type: `image/${fileExtension.toLowerCase()}`,
      media,
      srcSet: `${baseURL}?${qpA.join("&")}`,
    };
  });

  const lastSource =
    (sources && sources.length && sources.slice(-1)[0]?.srcSet) || null;
  return defaultImage?.url || lastSource || fallbackSrc;
};
