import PropTypes from "prop-types";
import "./style.scss";

const PAGESUITE_BASE_URL =
    "https://enewspaper.tampabay.com/html5/reader/production/default.aspx";
const PAGESUITE_THUMBNAIL_URL =
    "https://edition.pagesuite.com/get_image.aspx";

const PageSuiteEdition = ({ customFields }) => {
    const {
        pubId = "3510cf0d-51d2-4b83-b842-8c4b814b7643",
        pubName = "",
        pageTitle = "PageSuite e-Edition",
        enableHeading = true,
        thumbnailWidth = 280,
        iframeHeight = 800,
    } = customFields || {};

    const readerUrl = `${PAGESUITE_BASE_URL}?pubname=${encodeURIComponent(pubName)}&pubid=${pubId}`;
    const thumbnailUrl = `${PAGESUITE_THUMBNAIL_URL}?w=${thumbnailWidth}&pbid=${pubId}&pnum=1`;

    return (
        <div className="pagesuite-edition-wrapper" id="pagesuite-edition">
            <div className="container">
                <div className="beacon-divider-new"></div>
                {enableHeading && (
                    <h2 className="beacon-feature-title">
                        <b>{pageTitle}</b>
                    </h2>
                )}

                {/* Thumbnail preview */}
                <div className="pagesuite-thumbnail-container">
                    <a
                        href={readerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pagesuite-thumbnail-link"
                    >
                        <img
                            src={thumbnailUrl}
                            alt={`${pageTitle} - Front Page`}
                            className="pagesuite-thumbnail-image"
                        />
                        <span className="pagesuite-thumbnail-caption">
                            Click to open in new tab
                        </span>
                    </a>
                </div>

                {/* Embedded reader iframe */}
                <div className="pagesuite-iframe-container">
                    <iframe
                        src={readerUrl}
                        title={pageTitle}
                        className="pagesuite-iframe"
                        style={{ height: `${iframeHeight}px` }}
                        allowFullScreen
                        frameBorder="0"
                    />
                </div>
            </div>
        </div>
    );
};

PageSuiteEdition.propTypes = {
    customFields: PropTypes.shape({
        pubId: PropTypes.string.tag({
            label: "Publication ID",
            defaultValue: "3510cf0d-51d2-4b83-b842-8c4b814b7643",
            description: "The PageSuite publication ID (pubid parameter)",
        }),
        pubName: PropTypes.string.tag({
            label: "Publication Name",
            defaultValue: "",
            description: "The PageSuite publication name (pubname parameter)",
        }),
        pageTitle: PropTypes.string.tag({
            label: "Section Title",
            defaultValue: "PageSuite e-Edition",
        }),
        enableHeading: PropTypes.bool.tag({
            label: "Enable Heading",
            defaultValue: true,
        }),
        thumbnailWidth: PropTypes.number.tag({
            label: "Thumbnail Width (px)",
            defaultValue: 280,
        }),
        iframeHeight: PropTypes.number.tag({
            label: "Reader Height (px)",
            defaultValue: 800,
        }),
    }),
};

PageSuiteEdition.label = "PageSuite E-Edition";

export default PageSuiteEdition;
