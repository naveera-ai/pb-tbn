import { useFusionContext } from "fusion:context";
import CountyHeader from "../county-header/default";
import PublicationHeader from "../publication-header/default";
import CategoryHeader from "../category-header/default";
import SubCategoryHeader from "../subcategory-header/default";
import { sections } from "../../../../config/section-data";
import "./header.scss";

export default function SubHeader() {
  const { requestUri } = useFusionContext();

  const path = requestUri?.split("?")[0] || "/";
  const segments = path
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .filter(Boolean);

  let checkHeaderType = segments?.length || 0;
  let headerMenus = sections;

  const countyName = segments[0] || "";
  const publicationName = segments[1] || "";
  const categoryName = segments[2] || "";

  let subCategoryMenus = [];
  let sectionPath = "";

  if (
    countyName != "about" &&
    countyName != "contact" &&
    countyName != "e-edition" &&
    countyName != "beacon-delivery" &&
    countyName != "artAndEntertainment" &&
    checkHeaderType === 1
  ) {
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
  } else if (checkHeaderType === 3) {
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

  const sectionProps = sectionPath
    ? { "arc-site": arcSite, section: sectionPath }
    : {};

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
              {...sectionProps}
            />
          </div>
        </div>
      )}

        <div className="sub-header-border">
          <div className="container nav-container">
          </div>
        </div>
      </div>
  );
}
