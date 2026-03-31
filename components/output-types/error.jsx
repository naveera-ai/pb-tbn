import React from "react";
import { DOMAIN_NAME } from "fusion:environment";

const ErrorOutputType = () => {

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
