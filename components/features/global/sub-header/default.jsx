import { useFusionContext } from "fusion:context";
import CountyHeader from "../county-header/default";
import PublicationHeader from "../publication-header/default";
import CategoryHeader from "../category-header/default";
import { sections } from "../../../../config/section-data";
import "./header.scss"

export default function SubHeader() {
  
  const { requestUri } = useFusionContext();

  const path = requestUri?.split("?")[0] || "/";
  const segments = path.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  const checkHeaderType = segments.length;

  const countyName = segments[0] || "";
  const publicationName = segments[1] || "";


  let headerMenus = [];

  if (checkHeaderType === 0) {
    headerMenus = sections;
  } else if (checkHeaderType === 1) {
    const currentCounty = sections.find((c) => c.url === `/${countyName}`) || {};
    headerMenus = currentCounty.publication || [];
  } else if (checkHeaderType === 2) {
    const currentCounty = sections.find((c) => c.url === `/${countyName}`) || {};
    const currentPublication = currentCounty.publication?.find(
      (p) => p.url === `/${countyName}/${publicationName}`
    );
    headerMenus = currentPublication?.category || [];
  }

  return (
    <div className="beacon-sub-header">
      <div className="container nav-container sub-header-bg">
        {checkHeaderType === 0 && <CountyHeader headerMenus={headerMenus} url={`/${countyName}`} />}
        {checkHeaderType === 1 && <PublicationHeader headerMenus={headerMenus} url={`/${countyName}`} />}
        {checkHeaderType >= 2 && <CategoryHeader headerMenus={headerMenus} url={`/${countyName}/${publicationName}`} />}
      </div>
    </div>
  );
}
