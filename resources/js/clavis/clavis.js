const env =
  window?.Fusion?.environment?.ENVIRONMENT === `tbt-${window?.Fusion?.environment?.ARC_MX_ID}`
    ? "prod"
    : "sandbox";

const sdkConfig = {
  protocol: "https",
  host: `clavis-tbt-${env}.arc-perso.aws.arc.pub`,
  port: "",
  site: "beacon-media",
};

const clavis = ClavisSDK?.default
  ? ClavisSDK.default.newInstanceFromConfig(sdkConfig)
  : null;

// Set UUID to a randomized string
let uuid = Array.from({ length: 24 }, () =>
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(
    Math.random() * 62,
  ),
).join("");
const clavis_UUID = localStorage.getItem("Clavis_UUID");

// Detect clicks, but only parse clicks on links that have the data attribute `data-clavis`.
document.addEventListener("click", (event) => {
  const element = event.target.closest("[data-clavis]");
  if (!element) return;

  const clavisStoryID = element.getAttribute("data-clavis");
  if (!clavisStoryID) return;

  // Search for an href. Check the element itself, then its parents, then its children.
  const href =
    element.href ||
    element.getAttribute("href") ||
    element.closest("a")?.href ||
    element.querySelector("a")?.href;

  if (!href) return;

  event.preventDefault();

  // Set previousUrl in sessionStorage for the handleRedirect logic consistency.
  if (typeof window !== "undefined" && typeof sessionStorage !== "undefined") {
    sessionStorage.setItem(
      "previousUrl",
      window.location.pathname + window.location.search,
    );
  }

  // Set Clavis click data.
  const click = {
    eventType: "click",
    timestamp: Date.now(),
    document: {
      id: clavisStoryID,
      site: "beacon-media",
    },
    user: { id: clavis_UUID },
  };

  // Send the click event to Clavis, then go to where the link wants.
  if (clavis) {
    clavis
      .event(click)
      .then(() => {
        window.location.href = href;
      })
      .catch(() => {
        window.location.href = href;
      });
  } else {
    window.location.href = href;
  }
});
