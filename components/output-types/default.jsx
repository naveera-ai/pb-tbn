import React from "react";
import { bindMxIdwithUrl } from "~/helpers/utils";
import Favicons from "./../features/favicons";
import { ENVIRONMENT } from "fusion:environment";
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
        src={bindMxIdwithUrl(deployment(`${contextPath}/resources/js/jquery-3.5.1.min.js`))}
      />
      <script
          async
          src="https://securepubads.g.doubleclick.net/tag/js/gpt.js"
          crossOrigin="anonymous"
        ></script>
      {/* CLAVIS! */}
      <script
        src={`https://cdn-clavis-tbt-${ENVIRONMENT === "production" ? "prod" : "sandbox"}.arc-perso.aws.arc.pub/clavis.main.js.gz`}
      />
      <script
        type="module"
        src={bindMxIdwithUrl(deployment(`${contextPath}/resources/js/clavis/clavis.js`))}
      />
      {/* Google Tag Manager */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-ZX61TSW3GT"></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-ZX61TSW3GT');
    `,
        }}
      />
    </head>
    <body>
      <div id="fusion-app" className="output-type--default">{children}</div>
      <Fusion />
    </body>
  </html>
);
