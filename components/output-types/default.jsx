import React from "react";
import { bindMxIdwithUrl } from "~/helpers/utils";
import Favicons from "./../features/favicons";
import { ENVIRONMENT, CLAVIS_CDN_URL, GA_TRACKING_ID } from "fusion:environment";
export default ({
  children,
  contextPath,
  deployment,
  CssLinks,
  Fusion,
  Libs,
  metaValue,
  MetaTags,
}) => (
  <html lang="en">
    <head>
      <title>Beacon Media</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <MetaTags />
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
      <script
        src={CLAVIS_CDN_URL}
      />
      <script
        type="module"
        src={bindMxIdwithUrl(deployment(`${contextPath ? `${contextPath}/` : ""}resources/js/clavis/clavis.js`))}
      />
      {/* Google Tag Manager */}
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}></script>
      <script src={bindMxIdwithUrl(deployment(`${contextPath ? `${contextPath}/` : ""}resources/js/google-analytics.js`))}></script>
    </head>
    <body>
      <div id="fusion-app" className="output-type--default">{children}</div>
      <Fusion />
      <script
        dangerouslySetInnerHTML={{
          __html: `
        (function() {
          if (window.location.pathname.includes('/ellipsis-preview/')) {
              // If we see "Not Found" or if the article component is missing, redirect.
              // We use a timeout to give the page a chance to render locally if it's beacon-media.
              setTimeout(function() {
                  var isNotFound = document.body.innerText.trim() === 'Not Found';
                  var isNoArticle = !document.querySelector('.article');
                  if (isNotFound || isNoArticle) {
                      var pathParts = window.location.pathname.split('/');
                      var id = pathParts[pathParts.indexOf('ellipsis-preview') + 1];
                      if (id) {
                          window.location.href = 'https://www.tampabaytest.com/ellipsis-preview/' + id + '/?_ignoreCache=true';
                      }
                  }
              }, 500);
          }
        })();
      `,
        }}
      />
    </body>
  </html>
);
