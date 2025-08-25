import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useFusionContext } from "fusion:context";
import getProperties from "fusion:properties";
import siteConfig from "~/environment/index";
import { sections } from "~/config/section-data";
import "./style.scss";

const BannerImage = ({ customFields = {} }) => {
  const { images = {}, defaultImage = null } = customFields;

  const { arcSite, requestUri, request_path } = useFusionContext();

  let siteProperties = getProperties(arcSite) || {};
  if ((!siteProperties || !siteProperties.resizerAuthKey) && siteConfig[arcSite]) {
    const currentEnv =
      process.env.NODE_ENV === "production" ? "prod" : "sandbox";
    siteProperties = siteConfig[arcSite][currentEnv] || {};
  }

   const baseUrl =
    siteProperties.bannerImageBaseURL ||
    (process.env.NODE_ENV === "production"
      ? "https://tbt.arcpublishing.com"
      : "https://sandbox.tbt.arcpublishing.com");
  const authKey = siteProperties.resizerAuthKey || "";

  const [shouldDisplay, setShouldDisplay] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const onLoad = (e) => {
  console.log("Banner image loaded successfully");
};

const onError = (e) => {
  if (retryCount < 2) {
    setTimeout(() => {
      e.target.src = getImageUrl(primaryImageId);
      setRetryCount(prev => prev + 1);
    }, 300);
  } else {
    e.target.style.display = "none";
    console.error("Failed to load banner image after retries:", primaryImageId);
  }
};

  const normalizePath = (path = "") =>
    path.replace(/^\/pf/, "").replace(/\/$/, "").split("?")[0] || "/";

  const currentPath = normalizePath(requestUri || request_path || "/");

  const bannerEntries = Object.entries(images);

  const getImageUrl = (photoId, width = 1600, height = 600) => {
    if (!photoId || typeof photoId !== "string") return "";
    return `${baseUrl}/resizer/v2/${photoId}.jpg?width=${width}&height=${height}${authKey ? `&auth=${authKey}` : ""}`;
  };

  const findMatchingEntry = () =>
    bannerEntries.find(([url]) =>
      currentPath.startsWith(normalizePath(url))
    ) || (defaultImage ? ["default", defaultImage] : null);

  useEffect(() => {
    const allUrls = sections.flatMap((section) => [
      section.url,
      ...(section.publication?.map((pub) => pub.url) || []),
    ]);

    const isMatch = allUrls.some((path) =>
      currentPath.startsWith(normalizePath(path))
    );

    setShouldDisplay(isMatch);
  }, [currentPath]);

  const currentEntry = findMatchingEntry();

  const [matchedUrl, primaryImageId] = currentEntry || ['', null];

 
  useEffect(() => {
    if (primaryImageId) {
      console.log("Testing image URL for:", primaryImageId);
      const testImage = new Image();
      testImage.onload = () => console.log("Image test: OK -", getImageUrl(primaryImageId));
      testImage.onerror = () => console.log("Image test: FAILED -", getImageUrl(primaryImageId));
      testImage.src = getImageUrl(primaryImageId);
    }
  }, [primaryImageId]);

  if (!shouldDisplay || !currentEntry) return null;
  

  return (
    <div className="banner-container">
      <img
        src={getImageUrl(primaryImageId)}
        alt={matchedUrl}
        className="banner-image__primary"
        onLoad={onLoad}
        onError={ onError}
      />
    </div>
  );
};

BannerImage.label = "Banner Image";

BannerImage.propTypes = {
  customFields: PropTypes.shape({
    images: PropTypes.kvp.tag({
      description: "Enter URL in first field, Banner Image ID in second field",
      label: "Banner Images",
      newItemText: "Add Banner",
    }),
    defaultImage: PropTypes.string.tag({
      description: "Photo Center ID of the default banner to display (optional)",
      label: "Default Banner ID",
      defaultValue: "Default photo id",
    }),
  }),
};

export default BannerImage;