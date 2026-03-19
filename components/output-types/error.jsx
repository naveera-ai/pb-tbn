import React from "react";
import { DOMAIN_NAME } from "fusion:environment";

const ErrorOutputType = ({ requestUri }) => {
    const isEllipsisPreview = requestUri?.includes("/ellipsis-preview/");

    if (isEllipsisPreview) {
        // Extract the story ID from the path: /ellipsis-preview/{id}/
        const pathParts = requestUri?.split("/") || [];
        const previewIndex = pathParts.indexOf("ellipsis-preview");
        const id = pathParts[previewIndex + 1] || "";

        const redirectUrl = `${DOMAIN_NAME}/ellipsis-preview/${id}/?_ignoreCache=true`;

        console.log("ERROR OUTPUT: TBT redirect triggered for", requestUri);
        console.log("ERROR OUTPUT: Redirecting to", redirectUrl);

        return (
            <html lang="en">
                <head>
                    <title>Redirecting...</title>
                    {/* Immediate meta-refresh redirect (server-side safe) */}
                    <meta httpEquiv="refresh" content={`0;url=${redirectUrl}`} />
                </head>
                <body>
                    <p>Redirecting to Tampa Bay Times preview...</p>
                    {/* Client-side JS redirect as backup */}
                    <script
                        dangerouslySetInnerHTML={{
                            __html: `window.location.replace("${redirectUrl}");`,
                        }}
                    />
                </body>
            </html>
        );
    }

    // Default 404 page for all other missing pages
    return (
        <html lang="en">
            <head>
                <title>Page Not Found — Beacon Media</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </head>
            <body>
                <div style={{ textAlign: "center", padding: "80px 20px", fontFamily: "sans-serif" }}>
                    <h1>404 — Page Not Found</h1>
                    <p>The page you requested could not be found.</p>
                    <a href="/">Return to Home</a>
                </div>
            </body>
        </html>
    );
};

export default ErrorOutputType;
