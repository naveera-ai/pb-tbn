const env = window?.Fusion?.environment?.ENVIRONMENT === "tbt-fff3c4e3" ? "prod" : "sandbox";

const sdkConfig = {
  protocol: "https",
  host: `clavis-tbt-${env}.arc-perso.aws.arc.pub`,
  port: "",
  site: "beacon-media",
};

const clavis = ClavisSDK?.default ? ClavisSDK.default.newInstanceFromConfig(sdkConfig) : null;

// Set UUID to a randomized string
let uuid = Array.from({ length: 24 }, () =>
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(Math.random() * 62),
).join("");
const clavis_UUID = localStorage.getItem("Clavis_UUID");;

// Detect clicks, but only parse clicks on links that have the data attribute `data-clavis`.
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-clavis]");
  const clavisStoryID = link ? link.getAttribute("data-clavis") : null;
  if (!clavisStoryID) return;

  event.preventDefault();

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
    clavis.event(click).then((response) => {
      setTimeout(() => (window.location.href = link.href), 100);
    });
  } else {
    setTimeout(() => (window.location.href = link.href), 100);
  }
});
