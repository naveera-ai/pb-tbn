import { useState, useEffect } from "react";
import { generatePath } from "~/helpers/utils";
import { useFusionContext } from "fusion:context";
import "../county-header/styles.scss";

export default function SubCategoryHeader({ headerMenus = [], url = "", categoryName = "", mainCategoryUrl = "" }) {
    if (!headerMenus?.length) return null;

    const currentPath = fusionContext?.requestUri || fusionContext?.path || "";

  return (
    <div className="sub-tertiary-bg">
      <div className="container nav-container">
        <div className="beacon-tertiary-navigation">
        <div className="subcategory-scroll">
          <a
            key="main-category"
            href={generatePath(mainCategoryUrl)}
            className={`subcategory-link main-category ${url === mainCategoryUrl ? "active" : ""}`}
          >
            {categoryName}
          </a>
          {/* Subcategories */}
          {headerMenus.map((sub) => (
            <a
              key={sub.url}
              href={generatePath(sub.url)}
              className={`subcategory-link ${
                url === sub.url ? "active" : ""
              }`}
            >
              {sub.name}
            </a>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}