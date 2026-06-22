/* eslint-disable no-param-reassign */
/* eslint-disable import/extensions */
/* eslint-disable camelcase */
import axios from "axios";

const READER_BASE =
  "https://enewspaper.tampabay.com/html5/reader/production/default.aspx";

// All known TBN publication IDs (used when no specific pubIds are requested)
const ALL_PUB_IDS = [
  "3510cf0d-51d2-4b83-b842-8c4b814b7643", // Bellair
  "b8433df0-7a26-4f54-ac7c-5d488d9cd2df", // Carrollwood CP Westchase
  "a12af379-07b6-4753-bcf6-db01658ef379", // Centro Tampa
  "6f4c144d-1804-4eca-8644-bbb50f3e0d37", // Dunedin / Clearwater
  "d51937bc-7903-40f5-bf71-68b4f5c96e5a", // Hernando Today
  "9172d43e-3c6d-41d6-b57a-0f0ab0490a48", // Land O Lakes
  "ec34f443-cfb9-4141-97c4-e9352a8a494b", // North Pinellas Tarpon Springs
  "9e5f81d7-2b10-4506-8da4-c60d8e4db855", // Palm Harbor
  "5f753c5b-0626-4454-a085-0d3699e9fd2d", // Palmetto & Ellenton
  "dee238cd-11ba-4818-b023-7366002ca0bc", // Bradenton
  "384cf6fd-9f7d-4f21-ae3e-88dde836be84", // Parrish
  "09ee388c-b9da-4050-8471-7ff78b449741", // Seminole
  "a1beeff6-e2cd-463a-a162-33fe1e0db5cd", // St Petersburg East
  "3c362c78-f20f-4217-96c3-841094cb3712", // St Petersburg West
  "80e47d49-e817-46ce-af12-f8b1bcacfcea", // Suncoast News / Pasco
  "2521dd58-b5e5-46ea-8367-1b8d21fd4444", // Temple Terrace / New Tampa
  "6319c62d-ec24-49e5-a135-273b17e1d421", // Wesley Chapel Weekly
];

// Extracts a quoted JS variable value from PageSuite reader HTML
const extractVar = (html, varName) => {
  const m = html.match(new RegExp(`${varName}\\s*=\\s*"([^"]+)"`));
  return m ? m[1] : null;
};

// Fetches live edition data for a single pub ID directly from PageSuite.
// PageSuite requires two cookies to serve the reader HTML:
//   html5pubguid = <pubId>
//   cookie_check = true
// These can be set manually — no redirect handshake needed.
const fetchEditionForPub = (pubId) => {
  const cookie = `html5pubguid=${pubId}; cookie_check=true`;
  return axios
    .get(`${READER_BASE}?pubid=${pubId}`, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Cookie: cookie,
      },
      maxRedirects: 5,
      timeout: 10000,
    })
    .then((resp) => {
      const html = resp.data || "";
      const publicationName = extractVar(html, "publicationName");
      const editionguid = extractVar(html, "editionguid");
      const publishDateTime = extractVar(html, "publishDateTime");
      // editionDate format from PageSuite: "M/DD/YYYY" e.g. "10/29/2025"
      const editionDate = extractVar(html, "editionDate");

      if (!publicationName || !editionDate) return null;

      return {
        pubId,
        editionguid,
        publicationName,
        editionDate,        // "M/DD/YYYY"  — used for display
        publishDateTime,    // ISO string   — used for reliable date sorting/parsing
      };
    })
    .catch(() => null);
};

const fetch = (query) => {
  const { pubIds } = query;

  const ids = (pubIds || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  // Fall back to all known publications when no specific IDs are requested
  const targets = ids.length ? ids : ALL_PUB_IDS;

  return Promise.all(targets.map(fetchEditionForPub))
    .then((results) => {
      const editions = results.filter(Boolean);

      // Sort newest-first by publishDateTime
      editions.sort((a, b) => {
        const ta = a.publishDateTime ? new Date(a.publishDateTime).getTime() : 0;
        const tb = b.publishDateTime ? new Date(b.publishDateTime).getTime() : 0;
        return tb - ta;
      });

      return { editions };
    })
    .catch((error) => {
      console.error("Error fetching PageSuite edition data:", error);
      return { editions: [] };
    });
};

export default {
  schemaName: "ans-document",
  fetch,
  params: [
    {
      name: "pubIds",
      displayName: "Publication ID(s) — comma-separated (leave empty for all)",
      type: "text",
    },
  ],
};
