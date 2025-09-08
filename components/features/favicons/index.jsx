import React from "react";
import PropTypes from "prop-types";

const Favicons = props => {
  const { contextPath, deployment, alternate = null } = props;
  const faviconFolder = alternate || "default";

  return (
    <>
      {/* Brand Theme Color */}
      <meta name="theme-color" content="#228877" />

      {/* Standard Favicons */}
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={deployment(
          `${contextPath}/resources/images/favicons/${faviconFolder}/favicon-32x32.png`
        )}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={deployment(
          `${contextPath}/resources/images/favicons/${faviconFolder}/favicon-16x16.png`
        )}
      />
      <link
        rel="shortcut icon"
        href={deployment(
          `${contextPath}/resources/images/favicons/${faviconFolder}/favicon.ico`
        )}
      />

      {/* Apple Touch Icons */}
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={deployment(
          `${contextPath}/resources/images/favicons/${faviconFolder}/apple-icon-180x180.png`
        )}
      />

      {/* Manifest (PWA) */}
      <link
        rel="manifest"
        href={deployment(
          `${contextPath}/resources/images/favicons/${faviconFolder}/manifest.json`
        )}
      />

      {/* Microsoft Tiles */}
      <meta name="msapplication-TileColor" content="#228877" />
      <meta
        name="msapplication-config"
        content={deployment(
          `${contextPath}/resources/images/favicons/${faviconFolder}/browserconfig.xml`
        )}
      />

      {/* Safari Pinned Tab (optional, if you add this asset) */}
      <link
        rel="mask-icon"
        href={deployment(
          `${contextPath}/resources/images/favicons/${faviconFolder}/safari-pinned-tab.svg`
        )}
        color="#228877"
      />

      {/* Facebook App ID (if needed) */}
      <meta property="fb:app_id" content="117591765631093" />
    </>
  );
};

Favicons.propTypes = {
  alternate: PropTypes.string,
  contextPath: PropTypes.string,
  deployment: PropTypes.func
};

export default Favicons;
