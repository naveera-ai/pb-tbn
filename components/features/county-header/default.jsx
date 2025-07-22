import React from "react";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import { ENVIRONMENT } from "fusion:environment";
import "./header.css"; // Optional: for custom CSS tweaks
import logoImg from "../../../../resources/images/logo.png";
import TBNWeeklyLogo from "../../../../resources/images/tbnweekly_logo.png";
import StpeteLogo from "../../../../resources/images/stpete_logo.png";
import FloridatrendLogo from "../../../../resources/images/floridatrend_logo.png";

// Define logos for different sites

const logos = {
  tbnweekly: TBNWeeklyLogo,
  suncoast: StpeteLogo,
  default: logoImg,
};

// Function to generate correct path based on environment
const generatePath = (path, query = "") => {
  const basePath =
    ENVIRONMENT === "tbt-sandbox-1eb7f515" || ENVIRONMENT === "localhost"
      ? "/pf"
      : "";
  return `${basePath}${path}/?_website=tampa-bay-projects&mxId=${
    ENVIRONMENT === "localhost" ? "00000000" : "1eb7f515"
  }`;
};

// Function to get the appropriate site logo based on pathname
const getSiteLogo = () => {
  const pathname = window.location.pathname;
  if (pathname.includes("tbnweekly")) return logos.tbnweekly;
  if (pathname.includes("suncoast")) return logos.suncoast;
  return logos.default;
};

// Function to determine background class based on pathname
const getBgClass = () => {
  const pathname = window.location.pathname;
  if (pathname.includes("tbnweekly")) return "tbnweekly";
  if (pathname.includes("suncoast")) return "suncoast";
  return "";
};

const Header = () => {
const { arcSite } = useFusionContext();
  const navigationData = useContent({
    source: 'navigation',
    query: { arcSite },
  });

  if (!navigationData) return null;

console.log("Story Query:", navigationData);

  <div className="body_wrapper" style={{ position: "relative", zIndex: 100 }}>
    <div className="center">
      {/* Header Row 1 */}
      <div className="header_area header_row_1">
        <div className="logo floatleft">
          <a href={generatePath("/")}>
            <img src={getSiteLogo()} alt="logo" />
          </a>
        </div>

                  <div className={`top_menu main_menu center_menu ${getBgClass()}`}>
          <ul>
            <li>
              <a href={generatePath("/live")}>Live</a>
            </li>
            <li>
              <a href={generatePath("/")}>Home</a>
            </li>
            <li>
              <a href={generatePath("/economy")}>Economy</a>
            </li>
            <li>
              <a href={generatePath("/about")}>About</a>
            </li>
            <li>
              <a href={generatePath("/subscribe")}>Subscribe</a>
            </li>
            <li>
              <a href={generatePath("/login")}>Login</a>
            </li>
          </ul>
        </div>

        <div className="social_plus_search floatright">
          <div className="social">
            <ul>
              <li>
                <a href="#" className="twitter"></a>
              </li>
              <li>
                <a href="#" className="facebook"></a>
              </li>
              <li>
                <a href="#" className="feed"></a>
              </li>
            </ul>
          </div>
          <div className="search">
            <form
              action={generatePath("/search")}
              method="post"
              id="search_form"
            >
              <input type="text" placeholder="Search news" id="s" />
              <input type="submit" id="searchform" value="search" />
              <input type="hidden" value="post" name="post_type" />
            </form>
          </div>
        </div>
      </div>

      {/* Header Row 2: Subdomain menu */}
      <div className="header_area header_row_2">
        <div className={`subdomain_menu ${getBgClass()}`}>
          <ul>
            <li>
              <a href={generatePath("/tbnweekly")}>TBN Weekly</a>
            </li>
            <li>
              <a href={generatePath("/suncoast")}>Sun Coast</a>
            </li>
             <li>
              <a href={generatePath("/setup-scroll")}>Big Story</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
}

export default Header;
