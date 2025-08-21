import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { sections } from "~/config/section-data";
import "./style.scss";

const BannerImage = (props) => {
  const {
    customFields: { 
      showCarousel = false, 
      images = {}, 
      defaultImage = null,
      carouselTitle = "View More Banners"
    }
  } = props;

  const [shouldDisplay, setShouldDisplay] = useState(false);
  const [showBanners, setShowBanners] = useState(false);
  const [carouselHeight, setCarouselHeight] = useState(0);
  const carouselRef = useRef(null);

  const normalizePath = (path = "") =>
    path.replace(/^\/pf/, "").replace(/\/$/, "").split("?")[0] || "/";

    const currentPath = normalizePath(window.location.pathname);

  const bannerEntries = Object.entries(images);

  const getImageUrl = (photoId, width = 1600, height = 600) =>
    photoId
      ? `https://cloudfront-us-east-1.images.arcpublishing.com/sandbox.tbt/resizer/v2/${photoId}.jpg?width=${width}&height=${height}&smart=true`
      : "";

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

    if (showBanners && carouselRef.current) {
      setCarouselHeight(carouselRef.current.scrollHeight);
    }
  }, [showBanners, currentPath]); // ✅ depend on currentPath

  const handleToggleClick = () => setShowBanners((prev) => !prev);

  const currentEntry = findMatchingEntry();
  if (!shouldDisplay || !currentEntry) return null;

  const [matchedUrl, primaryImageId] = currentEntry;

  return (
    <div className="banner-container">
      {/* Primary Banner Image */}
      <img
        src={getImageUrl(primaryImageId, 1600, 600)}
        alt={matchedUrl}
        className="banner-image__primary"
        onError={(e) => {
          e.target.style.display = "none";
          console.error("Failed to load banner image:", primaryImageId);
        }}
      />

      {/* Carousel */}
      {showCarousel && bannerEntries.length > 1 && (
        <>
          <button
            className="banner-carousel__toggle"
            onClick={handleToggleClick}
            aria-expanded={showBanners}
          >
            {carouselTitle} {showBanners ? "▲" : "▼"}
          </button>

          <div
            className={`banner-carousel ${showBanners ? "open" : "closed"}`}
            style={{ height: showBanners ? carouselHeight : 0 }}
            ref={carouselRef}
          >
            <div className="banner-carousel__images">
              {bannerEntries.map(([url, photoId]) =>
                photoId !== primaryImageId ? (
                  <img
                    key={photoId}
                    src={getImageUrl(photoId, 800, 400)} 
                    alt={url}
                    className="banner-image__secondary"
                    onError={(e) => {
                      e.target.style.display = "none";
                      console.error("Failed to load banner image:", photoId);
                    }}
                  />
                ) : null
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

BannerImage.label = "Banner Image";

BannerImage.propTypes = {
  customFields: PropTypes.shape({
    showCarousel: PropTypes.bool.tag({
      description: "Enable to show additional banners in a dropdown carousel",
      label: "Show Banner Carousel?"
    }),
    images: PropTypes.kvp.tag({
      description: "Enter URL in first field, Banner Image ID in second field",
      label: "Banner Images"
    }),
    defaultImage: PropTypes.string.tag({
      description: "Photo Center ID of the default banner to display (optional)",
      label: "Default Banner ID"
    }),
    carouselTitle: PropTypes.string.tag({
      description: "Text for the carousel toggle button",
      label: "Carousel Toggle Text",
      defaultValue: "View More Banners"
    })
  })
};

export default BannerImage;
