import { useEffect, useState } from "react";
import { useFusionContext } from "fusion:context";
import PropTypes from "prop-types";

import CountyHeader from "../county-header/default";
import PublicationHeader from "../publication-header/default";
import CategoryHeader from "../category-header/default";
import SubCategoryHeader from "../subcategory-header/default";
import { sections, staticMenuHeader } from "../../../../config/section-data";
import "./header.scss";

const SubHeader = ({ customFields }) => {
  const { requestUri } = useFusionContext();
  const [previousUrl, setPreviousUrl] = useState(
    sessionStorage.getItem("previousUrl")
  );

  useEffect(() => {
    const lastUrl = sessionStorage.getItem("previousUrl");
    setPreviousUrl(lastUrl || "");
  }, [requestUri]);

  const path = customFields.isArticle
    ? previousUrl?.split("?")[0] || "/"
    : requestUri?.split("?")[0] || "/";

  const segments = path
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .filter(Boolean);

  let checkHeaderType = segments?.length || 0;
  let headerMenus = sections;

  const countyName = segments[0] || "";
  const publicationName = segments[1] || "";
  const categoryName = segments[2] || "";
  const subcategoryName = segments[3] || "";

  let subCategoryMenus = [];

  const excludedCounties = [
    "about",
    "contact",
    "e-edition",
    "beacon-delivery",
    "arts-entertainment",
    "ae",
    "beaconbites",
    "business",
    "community",
    "crime-cops",
    "health",
    "local-government",
    "schools",
    "sports",
    "transportation",
    "viewpoints",
    "obituaries",
    "local-events",
  ];

  if (!excludedCounties.includes(countyName) && checkHeaderType === 1) {
    const currentCounty =
      sections.find((c) => c.url === `/${countyName}`) || {};
    headerMenus = currentCounty.publication || [];
  } else if (checkHeaderType === 2) {
    const currentCounty =
      sections.find((c) => c.url === `/${countyName}`) || {};
    const currentPublication = currentCounty.publication?.find(
      (p) => p.url === `/${countyName}/${publicationName}`
    );
    headerMenus = currentPublication?.category || [];
  } else if (checkHeaderType >= 3 && isNaN(categoryName)) {
    const currentCounty =
      sections.find((c) => c.url === `/${countyName}`) || {};
    const currentPublication = currentCounty.publication?.find(
      (p) => p.url === `/${countyName}/${publicationName}`
    );
    const currentCategory = currentPublication?.category?.find(
      (cat) => cat.url === `/${countyName}/${publicationName}/${categoryName}`
    );
    subCategoryMenus = currentCategory?.subcategory || [];
    headerMenus = currentPublication?.category || [];
  } else {
    checkHeaderType = 0;
  }

  headerMenus = headerMenus.filter((menu) => menu.name !== "Topics");

  return (
    <div className="beacon-sub-header">
      <div className="container nav-container sub-header-bg">
        {checkHeaderType === 0 && (
          <CountyHeader headerMenus={headerMenus} url={`/${countyName}`} />
        )}
        {checkHeaderType === 1 && (
          <PublicationHeader headerMenus={headerMenus} url={`/${countyName}`} />
        )}
        {checkHeaderType >= 2 && (
          <CategoryHeader
            headerMenus={headerMenus}
            url={`/${countyName}/${publicationName}`}
            isArticle={customFields.isArticle}
          />
        )}
      </div>

      {subCategoryMenus.length > 0 && (
        <div className="sub-tertiary-bg">
          <div className="container nav-container">
            <SubCategoryHeader
              headerMenus={subCategoryMenus}
              url={`/${countyName}/${publicationName}/${categoryName}`}
              categoryName={categoryName}
            />
          </div>
        </div>
      )}

      <div className="sub-header-border">
        <div className="container nav-container"></div>
      </div>
    </div>
  );
};

SubHeader.propTypes = {
  customFields: PropTypes.shape({
    isArticle: PropTypes.bool.tag({
      label: "Article",
      defaultValue: false,
    }),
  }),
};

SubHeader.label = "Sub Header";

export default SubHeader;
