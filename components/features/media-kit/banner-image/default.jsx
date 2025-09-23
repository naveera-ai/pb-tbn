import React from "react";
import PropTypes from "prop-types";
import { useFusionContext } from "fusion:context";
import { sections } from "~/config/section-data";
import "./style.scss";

const BannerImage = ({ customFields = {} }) => {
  const { images = {} } = customFields;
  const { requestUri, request_path } = useFusionContext();

  const bannerImageBaseURL =
    process.env.NODE_ENV === "production"
      ? "https://tbt.arcpublishing.com"
      : "https://sandbox.tbt.arcpublishing.com";

  const currentPath = (requestUri || request_path || "/").split("?")[0];
  const lastSegment =
    currentPath.replace(/^\/+/, "").split("/").filter(Boolean).pop() || "";

  // Check visibility and match image in one pass
  const isVisible = sections.some(({ url, publication }) =>
    [url, ...(publication?.map((p) => p.url) || [])].some((path) =>
      currentPath.startsWith(path)
    )
  );

  const imageId = images[lastSegment];

  if (!isVisible || !imageId) return null;

  return (
    <div className="container">
      <div className="banner-container col-md-12">
        <img
          src={`${bannerImageBaseURL}${imageId}`}
          alt={lastSegment}
          className="banner-image__primary"
        />
      </div>
    </div>
  );
};

BannerImage.label = "Banner Image";

BannerImage.propTypes = {
  customFields: PropTypes.shape({
    images: PropTypes.kvp.tag({
      description:  
        "Enter County or publication (e.g pinellas or st-petersburg), Resizer Path in second field",
      label: "Banner Images",
      newItemText: "Add Banner",
    }),
  }),
};

export default BannerImage;
