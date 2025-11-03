import { useState, useEffect } from "react";
import { generatePath } from "~/helpers/utils";
import { useFusionContext } from "fusion:context";
import "../county-header/styles.scss";

export default function SubCategoryHeader({
  headerMenus = [],
  url = "",
  categoryName = "",
  isArticle,
}) {
  const fusionContext = useFusionContext();

  if (!headerMenus.length) return null;

  const currentPath = isArticle
    ? sessionStorage.getItem("previousUrl") || "/"
    : fusionContext?.requestUri || fusionContext?.path || "";

  const isSubcategoryActive = (subUrl) => {
    const subSlug = subUrl.split("/").filter(Boolean).pop();
    return currentPath.includes(subSlug);
  };

  const isMainCategoryActive = () => {
    const mainSlug = url.split("/").filter(Boolean).pop();
    return (
      currentPath.includes(mainSlug) &&
      !headerMenus.some((sub) => isSubcategoryActive(sub.url))
    );
  };

  return (
    <div className="sub-tertiary-bg">
      <div className="container nav-container">
        <div className="beacon-tertiary-navigation">
          <div className="subcategory-scroll">
            <a
              key="main-category"
              href={generatePath(url)}
              className={`subcategory-link main-category ${
                isMainCategoryActive() ? "active" : ""
              }`}>
              {categoryName}
            </a>
            {/* Subcategories */}
            {headerMenus.map((sub) => (
              <a
                key={sub.url}
                href={generatePath(sub.url)}
                className={`subcategory-link ${
                  isSubcategoryActive(sub.url) ? "active" : ""
                }`}>
                {sub.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
