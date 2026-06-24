import { useContent } from "fusion:content";
import PropTypes from "prop-types";
import { useFusionContext } from "fusion:context";
import { generatePath, getPublicationDetails } from "../../../helpers/utils";
import DefaultImage from "~/resources/images/E-edition.png";
import "./style.scss";

const PAGESUITE_BASE_URL =
  "https://enewspaper.tampabay.com/html5/reader/production/default.aspx";
const PAGESUITE_THUMBNAIL_URL = "https://edition.pagesuite.com/get_image.aspx";

// Maps section-data publication names to PageSuite pub ID(s).
// Exact pub IDs from the TBN Publications document.
const PUB_NAME_TO_IDS = {
  // Pinellas
  "St. Petersburg": [
    "a1beeff6-e2cd-463a-a162-33fe1e0db5cd", // St Petersburg East
    "3c362c78-f20f-4217-96c3-841094cb3712", // St Petersburg West
  ],
  "Seminole & Beaches":                  ["09ee388c-b9da-4050-8471-7ff78b449741"],
  "Belleair & Largo":                    ["3510cf0d-51d2-4b83-b842-8c4b814b7643"],
  "Clearwater & Dunedin":                ["6f4c144d-1804-4eca-8644-bbb50f3e0d37"],
  "Tarpon Springs & East Lake":          ["ec34f443-cfb9-4141-97c4-e9352a8a494b"],
  "Palm Harbor, Safety Harbor & Oldsmar":["9e5f81d7-2b10-4506-8da4-c60d8e4db855"],
  // Pasco
  "Land O' Lakes":                       ["9172d43e-3c6d-41d6-b57a-0f0ab0490a48"],
  "Wesley Chapel":                       ["6319c62d-ec24-49e5-a135-273b17e1d421"],
  "New Port Richey":                     ["80e47d49-e817-46ce-af12-f8b1bcacfcea"],
  "Port Richey":                         ["80e47d49-e817-46ce-af12-f8b1bcacfcea"],
  // Hillsborough
  "Carrollwood, Westchase & Citrus Park":["b8433df0-7a26-4f54-ac7c-5d488d9cd2df"],
  "New Tampa & Temple Terrace":          ["2521dd58-b5e5-46ea-8367-1b8d21fd4444"],
  // Hernando
  "Spring Hill":                         ["d51937bc-7903-40f5-bf71-68b4f5c96e5a"],
  "Brooksville":                         ["d51937bc-7903-40f5-bf71-68b4f5c96e5a"],
  // Manatee
  "Palmetto & Ellenton":                 ["5f753c5b-0626-4454-a085-0d3699e9fd2d"],
  "Bradenton":                           ["dee238cd-11ba-4818-b023-7366002ca0bc"],
  "Parrish":                             ["384cf6fd-9f7d-4f21-ae3e-88dde836be84"],
};

// Converts an array of section-data publication names into a comma-separated
// pub ID string for the pagesuite-content-source query.
const getPubIds = (publicationsName) => {
  if (!publicationsName) return "";
  const names = Array.isArray(publicationsName) ? publicationsName : [publicationsName];
  const seen = new Set();
  names.forEach((name) => {
    (PUB_NAME_TO_IDS[name] || []).forEach((id) => seen.add(id));
  });
  return Array.from(seen).join(",");
};

const MONTH_ABBR = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// Formats a PageSuite editionDate string ("M/DD/YYYY") into "Oct 29, 2025".
// Deliberately avoids new Date() so the result is never affected by the
// browser's local timezone.
const formatEditionDate = (edition) => {
  if (!edition) return "";
  const raw = edition.editionDate;
  if (!raw) return "";
  const parts = raw.split("/");
  if (parts.length !== 3) return raw;
  const [m, d, y] = parts;
  const monthName = MONTH_ABBR[parseInt(m, 10) - 1];
  if (!monthName) return raw;
  return `${monthName} ${parseInt(d, 10)}, ${y}`;
};

const Edition = ({ customFields }) => {
  const {
    viewType = "vertical",
    isArticle,
    enableDate = true,
    enableName = true,
    editionType = "week-edition",
    pageTitle = "Last Week's e-Edition",
    enableHeading = false,
  } = customFields;

  const { requestUri } = useFusionContext();
  const isHorizontal = viewType === "horizontal";

  let path = isArticle
    ? requestUri?.split("?")[0] || "/"
    : requestUri?.split("?")[0] || "/";
  if (path.split("/")[2])
    path = "/" + path.split("/").filter(Boolean).slice(0, 2).join("/");

  if (
    typeof window !== "undefined" &&
    typeof document !== "undefined" &&
    path
  ) {
    const id = path.replace(/^\/|\/$/g, "");
    if (id && id !== "e-edition") {
      const target =
        document.getElementById(id) ||
        document.querySelector(
          `[id="${id === "e-edition" ? "week-edition" : "special-editions"}"]`,
        );
      if (target && typeof target.scrollIntoView === "function") {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  const publicationsName = getPublicationDetails(path.replace(/\/$/, ""));
  const pubIds = getPubIds(publicationsName);

  let { editions = [] } =
    useContent({
      source: "pagesuite-content-source",
      query: { pubIds },
    }) || {};

  if (viewType === "vertical" && editionType === "week-edition") {
    editions = editions.slice(0, 1);
  }

  // Thumbnail uses the edition-specific GUID from PageSuite for precision
  const getPageSuiteThumbnail = (edition) => {
    if (edition?.editionguid) {
      return `${PAGESUITE_THUMBNAIL_URL}?w=280&eid=${edition.editionguid}&pnum=1`;
    }
    if (edition?.pubId) {
      return `${PAGESUITE_THUMBNAIL_URL}?w=280&pbid=${edition.pubId}&pnum=1`;
    }
    return DefaultImage;
  };

  const handleImageClick = (edition) => {
    const pubId = edition?.pubId;
    if (pubId) {
      window.open(
        `${PAGESUITE_BASE_URL}?pubname=&pubid=${pubId}`,
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  return (
    editions?.length !== 0 && (
      <div className="beacon-most-popular-news" id={editionType}>
        <div className="container">
          <div className="beacon-divider-new"></div>
          {enableHeading && (
            <h2 className="beacon-feature-title">
              <b>{pageTitle}</b>
            </h2>
          )}
          <div
            className="row e-edition-container"
            style={{
              display: isHorizontal ? "flex" : "",
              flexWrap: isHorizontal ? "wrap" : "",
            }}>
            {editions?.map((edition, index) => {
              const formattedDate = formatEditionDate(edition);
              const isSpecialVertical = viewType === "vertical";

              return (
                <React.Fragment key={index}>
                  {isSpecialVertical ? (
                    <div
                      className="container special-edition-vertical"
                      style={{ marginTop: "10px" }}>
                      <div
                        className="special-edition-row"
                        onClick={() =>
                          viewType === "vertical" && editionType === "week-edition"
                            ? (window.location.href = generatePath("/e-edition"))
                            : handleImageClick(edition)
                        }
                        style={{ cursor: "pointer" }}>
                        <img
                          src={
                            editionType === "week-edition"
                              ? DefaultImage
                              : getPageSuiteThumbnail(edition)
                          }
                          alt={edition?.publicationName}
                          className={
                            editionType === "week-edition"
                              ? "special-edition-thumb week-edtion-thumb"
                              : "special-edition-thumb"
                          }
                        />
                        {editionType !== "week-edition" && (
                          <div className="special-edition-content">
                            <h3 className="special-edition-title">
                              {edition?.publicationName}
                            </h3>
                            <p className="special-edition-desc">
                              {"Check out our latest special section."}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div
                      className={
                        isHorizontal
                          ? "col-xs-12 col-sm-4 col-md-4"
                          : "e-dition-vertical-layout"
                      }>
                      <div
                        key={edition?.pubId}
                        style={{ cursor: "pointer", textAlign: "center" }}
                        onClick={() => handleImageClick(edition)}>
                        <img
                          src={getPageSuiteThumbnail(edition)}
                          alt={edition?.publicationName}
                          className={
                            editionType === "week-edition"
                              ? "e-dition-image-week"
                              : "e-dition-image"
                          }
                        />
                        <label style={{ marginTop: "0.5rem", fontSize: "1.5rem" }}>
                          {enableName && isHorizontal && edition?.publicationName}
                        </label>
                        <p>{enableDate && isHorizontal && formattedDate}</p>
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    )
  );
};

Edition.propTypes = {
  customFields: PropTypes.shape({
    viewType: PropTypes.oneOf(["vertical", "horizontal"]),
    editionType: PropTypes.oneOf(["week-edition", "special-editions"]).tag({
      label: "E-Edition Type",
      defaultValue: "week-edition",
    }),
    pageTitle: PropTypes.string.tag({
      label: "Title",
      defaultValue: "Last Week's e-Edition",
    }),
    enableDate: PropTypes.bool.tag({
      label: "Enable Date",
      defaultValue: true,
    }),
    enableName: PropTypes.bool.tag({
      label: "Enable Name",
      defaultValue: true,
    }),
    isArticle: PropTypes.bool.tag({
      label: "Article",
      defaultValue: false,
    }),
    enableHeading: PropTypes.bool.tag({
      label: "Enable Header",
      defaultValue: false,
    }),
  }),
};

Edition.label = "E-Edition";

export default Edition;
