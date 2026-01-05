import { useEffect, useState } from "react";
import { useFusionContext } from "fusion:context";
import PropTypes from "prop-types";

import CountyHeader from "../../../global/county-header/default";
import PublicationHeader from "../../../global/publication-header/default";
import CategoryHeader from "../../../global/category-header/default";
import SubCategoryHeader from "../../../global/subcategory-header/default";
import { sections, staticMenuHeader } from "../../../../config/section-data";
import "./header.scss";

const SubHeader = ({ customFields }) => {
  const { requestUri } = useFusionContext();
  const [previousUrl, setPreviousUrl] = useState();

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      typeof sessionStorage !== "undefined"
    ) {
      const lastUrl = sessionStorage.getItem("previousUrl");
      setPreviousUrl(lastUrl || "");
    }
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

  let countyName = segments[0] || "";
  const publicationName = segments[1] || "";
  const categoryName = segments[2] || "";
  const subcategoryName = segments[3] || "";
  if (
    [
      "pinellas-county",
      "pasco-county",
      "hillsborough-county",
      "hernando-county",
    ].includes(countyName)
  ) {
    countyName = countyName.replace("-county", "");
  }

  let subCategoryMenus = [];

  if (!staticMenuHeader.includes(countyName) && checkHeaderType === 1) {
    const currentCounty =
      sections.find((c) => c.url === `/${countyName}`) || {};
    headerMenus = currentCounty.publication || [];
  } else if (checkHeaderType === 2) {
    const currentCounty =
      sections.find((c) => c.url === `/${countyName}`) || {};
    const currentPublication = currentCounty.publication?.find(
      (p) => p.url === `/${countyName}/${publicationName}`
    );

    // Filter out duplicate categories based on their URL
    if (currentPublication?.category) {
      const uniqueCategories = Array.from(
        new Map(
          currentPublication.category.map((item) => [item.url, item])
        ).values()
      );
      currentPublication.category = uniqueCategories;
    }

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

  console.log("headerMenus:", headerMenus);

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
              isArticle={customFields.isArticle}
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
