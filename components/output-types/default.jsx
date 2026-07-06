import React from "react";
import { bindMxIdwithUrl } from "~/helpers/utils";
import Favicons from "./../features/favicons";
import UsercentricsCmp from "~/components/global/usercentrics-cmp";
import { CLAVIS_CDN_URL, GA_TRACKING_ID, DOMAIN_NAME } from "fusion:environment";
import { getImageValues } from "../../helpers/utils";
export default ({
  children,
  contextPath,
  deployment,
  CssLinks,
  Fusion,
  Libs,
  metaValue,
  MetaTags,
  globalContent,
  requestUri,
  siteProperties,
}) => {
  const pageTitle =
    metaValue("title") ||
    globalContent?.headlines?.basic ||
    siteProperties?.defaultSiteTitle ||
    "Beacon Media";
  const pageDescription =
    metaValue("description") ||
    metaValue("subheadline") ||
    globalContent?.description?.basic ||
    globalContent?.subheadlines?.basic ||
    "";

  const image = getImageValues(globalContent) || "";
  const shareImage =
    metaValue("image") ||
    metaValue("promo_image") ||
    metaValue("thumbnail") ||
    `${DOMAIN_NAME}/${image?.additional_properties?.resizeUrl}` ||
    "";

  // Prefer absolute website URLs from content to avoid bad fallback domains.
  const canonicalCandidate =
    globalContent?.website_url ||
    globalContent?.canonical_url ||
    globalContent?.site?.site_url ||
    metaValue("canonical_url") ||
    metaValue("canonicalURL") ||
    metaValue("url") ||
    "";

  const canonicalBase = siteProperties?.siteUrl || DOMAIN_NAME || "";
  const canonicalUrl =
    requestUri === "/homepage"
      ? canonicalBase
      : canonicalCandidate
      ? /^https?:\/\//i.test(canonicalCandidate)
        ? canonicalCandidate
        : `${canonicalBase}${canonicalCandidate}`
      : `${canonicalBase}${requestUri || ""}`;

  const shareImageUrl =
    shareImage && /^https?:\/\//i.test(shareImage)
      ? shareImage
      : shareImage
      ? `${canonicalBase}${shareImage}`
      : "";

  return (
    <html lang="en">
      <head>
        <UsercentricsCmp />
        <title>{pageTitle}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <MetaTags />
        <link rel="canonical" href={canonicalUrl} />
        <meta
          property="og:type"
          content={metaValue("pageType") === "article" ? "article" : "website"}
        />
        <meta property="og:site_name" content="Beacon Media" />
        <meta property="og:title" content={pageTitle} />
        {pageDescription ? (
          <meta property="og:description" content={pageDescription} />
        ) : null}
        <meta property="og:url" content={canonicalUrl} />
        {shareImageUrl ? <meta property="og:image" content={shareImageUrl} /> : null}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        {pageDescription ? (
          <meta name="twitter:description" content={pageDescription} />
        ) : null}
        {shareImageUrl ? <meta name="twitter:image" content={shareImageUrl} /> : null}
        <Libs />
        <CssLinks />
        <Favicons
          contextPath={contextPath}
          deployment={deployment}
          alternate={metaValue("favicon")}
        />
        {/* START: jQuery 3.5.1 */}
        {/* Downloaded from: https://jquery.com/download/ */}
        {/* Documentation: https://tampabaytimes.atlassian.net/l/c/ULyM7sk2 */}
        <script
          src={bindMxIdwithUrl(deployment(`${contextPath ? `${contextPath}/` : ""}resources/js/jquery-3.5.1.min.js`))}
        />
        <script
          async
          src="https://securepubads.g.doubleclick.net/tag/js/gpt.js"
          crossOrigin="anonymous"
        ></script>
        {/* CLAVIS! */}
        <script src={CLAVIS_CDN_URL} />
        <script
          type="module"
          src={bindMxIdwithUrl(deployment(`${contextPath ? `${contextPath}/` : ""}resources/js/clavis/clavis.js`))}
        />
        {/* Google Analytics 4 */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_TRACKING_ID}');`,
          }}
        />
      </head>
      <body>
        <div id="fusion-app" className="output-type--default">
          {children}
        </div>
        <Fusion />
      </body>
    </html>
  );
};
