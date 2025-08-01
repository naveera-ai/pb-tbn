import React from "react";
import Favicons from "./../features/favicons";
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
  <html>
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
    </head>
    <body>
      <div id="fusion-app" className="output-type--default">{children}</div>
      <Fusion />
    </body>
  </html>
);
