import React from "react";
import PropTypes from "prop-types";
import { bindMxIdwithUrl } from "~/helpers/utils";
// From ARC Learning Center:
// https://docs.arcxp.com/alc/en/how-to-change-the-favicon?sys_kb_id=5d3b372e478cf590eee38788436d4382&id=kb_article_view&sysparm_rank=1&sysparm_tsqueryId=337dfeed478b4a10a87626c2846d43bc

const Favicons = props => {
  const { contextPath: propContextPath, deployment, alternate = null } = props;
  const contextPath = propContextPath || "";
  // Ensure we fallback to "default" if alternate is undefined, null, or their string representations
  const faviconFolder = (alternate && alternate !== "undefined" && alternate !== "null") ? alternate : "default";

  return (
    <>
      {/* Brand Theme Color */}
      <meta name="theme-color" content="#228877" />

      {/* Standard Favicons */}
      <link
        rel="icon"
        type="image/x-icon"
        // href={favIcon}
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/favicon.ico`
        ))}
      />
      <link
        rel="apple-touch-icon-precomposed"
        sizes="57x57"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/apple-touch-icon-57x57.png`
        ))}
      />
      <link
        rel="apple-touch-icon"
        sizes="57x57"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/apple-icon-57x57.png`
        ))}
      />
      <link
        rel="apple-touch-icon"
        sizes="60x60"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/apple-icon-60x60.png`
        ))}
      />
      <link
        rel="apple-touch-icon"
        sizes="72x72"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/apple-icon-72x72.png`
        ))}
      />
      <link
        rel="apple-touch-icon"
        sizes="76x76"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/apple-icon-76x76.png`
        ))}
      />
      <link
        rel="apple-touch-icon"
        sizes="114x114"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/apple-icon-114x114.png`
        ))}
      />
      <link
        rel="apple-touch-icon"
        sizes="120x120"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/apple-icon-120x120.png`
        ))}
      />
      <link
        rel="apple-touch-icon"
        sizes="144x144"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/apple-icon-144x144.png`
        ))}
      />
      <link
        rel="apple-touch-icon"
        sizes="152x152"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/apple-icon-152x152.png`
        ))}
      />

      {/* Apple Touch Icons */}
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/apple-icon-180x180.png`
        ))}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/favicon-32x32.png`
        ))}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="96x96"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/favicon-96x96.png`
        ))}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/favicon-16x16.png`
        ))}
      />
      <link
        rel="manifest"
        href={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/manifest.json`
        ))}
      />

      {/* Microsoft Tiles */}
      <meta name="msapplication-TileColor" content="#228877" />
      <meta
        name="msapplication-TileImage"
        content={bindMxIdwithUrl(deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/ms-icon-144x144.png`
        ))}
      />

      {/* Safari Pinned Tab (optional, if you add this asset) */}
      <link
        rel="mask-icon"
        href={deployment(
          `${contextPath ? `${contextPath}/` : ""}resources/images/favicons/${faviconFolder}/safari-pinned-tab.svg`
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
