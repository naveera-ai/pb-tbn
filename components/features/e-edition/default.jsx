import { useContent } from "fusion:content";
import PropTypes from "prop-types";
import { useFusionContext } from "fusion:context";
import { S3_BUCKET_URL } from "fusion:environment";
import { generatePath, getPublicationDetails } from "../../../helpers/utils";
import DefaultImage from "~/resources/images/E-edition.png";
import "./style.scss";

const Edition = ({ customFields }) => {
  const {
    viewType = "vertical",
    isArticle,
    enableDate = true,
    enableName = true,
    editionType = "week-edition",
    pageTitle = "Last Week’s e-Edition",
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
          `[id="${id == "e-edition" ? "week-edition" : "special-editions"}"]`,
        );
      if (target && typeof target.scrollIntoView === "function") {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  let publicationsName = getPublicationDetails(path.replace(/\/$/, ""));

  let { editions = [] } =
    useContent({
      source: "week-edition-content-source",
      query: { publicationsName, editionType },
    }) || {};

  viewType == "vertical" && editionType == "week-edition"
    ? (editions = editions.slice(0, 1))
    : (editions = editions);

  const handleImageClick = (edition) => {
    if (edition.pdf) {
      window.open(
        `${S3_BUCKET_URL}/${edition.pdf}`,
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  return (
    editions?.length != 0 && (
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
              const [day, month, year] = edition?.editionDate.split("-");
              const dateObj = new Date(`${year}-${month}-${day}`);
              const formattedDate = dateObj.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              });

              const isSpecialVertical = viewType === "vertical";

              console.log("viewType==>", viewType);
              console.log("editionType==>", editionType);

              return (
                <React.Fragment key={index}>
                  {isSpecialVertical ? (
                    <div
                      className="container special-edition-vertical"
                      style={{ marginTop: "10px" }}>
                      <div
                        className="special-edition-row"
                        onClick={() =>
                          viewType == "vertical" &&
                          editionType == "week-edition"
                            ? (window.location.href =
                                generatePath("/e-edition"))
                            : handleImageClick(edition)
                        }
                        style={{ cursor: "pointer" }}>
                        <img
                          src={
                            editionType == "week-edition"
                              ? DefaultImage
                              : `${S3_BUCKET_URL}/${edition?.cover}`
                          }
                          alt={edition?.editionName}
                          className={
                            editionType == "week-edition"
                              ? "special-edition-thumb week-edtion-thumb"
                              : "special-edition-thumb"
                          }
                        />
                        {editionType != "week-edition" && (
                          <div className="special-edition-content">
                            <h3 className="special-edition-title">
                              {edition?.editionName}
                            </h3>

                            <p className="special-edition-desc">
                              {editionType == "week-edition"
                                ? "To view our latest e-Edition click the image on the left."
                                : "Check out our latest special section."}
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
                        key={edition?.id}
                        style={{
                          cursor: "pointer",
                          textAlign: "center",
                        }}
                        onClick={() => handleImageClick(edition)}>
                        <img
                          src={
                            editionType == "week-edition"
                              ? DefaultImage
                              : `${S3_BUCKET_URL}/${edition?.cover}`
                          }
                          alt={`Edition ${edition?.id}`}
                          className={
                            editionType == "week-edition"
                              ? "e-dition-image-week"
                              : "e-dition-image"
                          }
                        />

                        <label
                          style={{ marginTop: "0.5rem", fontSize: "1.5rem" }}>
                          {enableName && isHorizontal && edition?.editionName}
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
      defaultValue: "Last Weekâ€™s e-Edition",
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
