import React, { useState, useEffect } from "react";
import ArticleFacebook from "~/resources/icons/ArticleFacebook";
import ArticleLinkedIn from "~/resources/icons/ArticleLinkedIn";
import ArticleInstagram from "~/resources/icons/ArticleInstagram";
import ArticleTwitter from "~/resources/icons/ArticleTwitter";
import properties from "../../../properties/index.json";

const SocialShare = ({ customFields, item }) => {
  const { networks } = customFields;

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const isMobileDevice = /iPhone|iPod|Android/i.test(navigator.userAgent) || (navigator.userAgent.includes("Mac") && "ontouchend" in document);
    setIsMobile(isMobileDevice);
  }, []);

  const buildShareTargetUrl = (contentItem) => {
    const websiteUrl = contentItem?.website_url;
    if (websiteUrl && /^https?:\/\//i.test(websiteUrl)) return websiteUrl;

    const canonicalUrl = contentItem?.canonical_url;
    if (!canonicalUrl) {
      return typeof window !== "undefined" ? window.location?.href || "" : "";
    }
    if (/^https?:\/\//i.test(canonicalUrl)) return canonicalUrl;

    if (typeof window !== "undefined" && window.location?.origin) {
      return `${window.location.origin}${canonicalUrl}`;
    }

    return "";
  };

  const handleSocialShare = (contentItem, network) => {
    const canonicalUrl = contentItem?.canonical_url;
    const title = contentItem?.headlines?.basic || "";
    if (!canonicalUrl && !contentItem?.website_url) return;

    const newPath = canonicalUrl && typeof canonicalUrl === "string"
      ? canonicalUrl.replace(/^\/photos/, "")
      : canonicalUrl || "";
    const baseUrl = properties.SOCIAL_SHARE_BASE[network];

    if (!baseUrl) return;

    const shareTarget = buildShareTargetUrl({
      ...contentItem,
      canonical_url: newPath
    });
    if (!shareTarget) return;

    if (network === "instagram" && isMobile) {
      window.location.href = `${baseUrl}${encodeURIComponent(shareTarget)}`;
      setTimeout(() => {
        navigator.clipboard
          .writeText(shareTarget)
          .then(() =>
            console.log("Link copied! Share it on Instagram manually.")
          )
          .catch(() => console.log("Could not copy link."));
      }, 500);
      return;
    }

    const shareUrl =
      network === "facebook"
        ? `${baseUrl}${encodeURIComponent(shareTarget)}&quote=${encodeURIComponent(title)}`
        : network === "twitter"
        ? `${baseUrl}${encodeURIComponent(shareTarget)}&text=${encodeURIComponent(
            title
          )}`
        : `${baseUrl}${encodeURIComponent(shareTarget)}`;

    const width = 600;
    const height = 500;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;

    window.open(
      shareUrl,
      `${network}-share-dialog`,
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
  };

  return (
    <div className="d-flex align-center gap margin-top tbn-social-media-icons">
      {networks.includes("facebook") && (
        <div
          onClick={makeAccessibleClick(() => handleSocialShare(item, "facebook"))}
          onKeyDown={makeAccessibleClick(() => handleSocialShare(item, "facebook"))}
          className="more-item" tabIndex="0"
        >
          <ArticleFacebook />
        </div>
      )}
      {networks.includes("twitter") && (
        <div
          onClick={makeAccessibleClick(() => handleSocialShare(item, "twitter"))}
          onKeyDown={makeAccessibleClick(() => handleSocialShare(item, "twitter"))}
          className="more-item" tabIndex="0"
        >
          <ArticleTwitter />
        </div>
      )}
      {networks.includes("linkedin") && (
        <div
          onClick={makeAccessibleClick(() => handleSocialShare(item, "linkedin"))}
          onKeyDown={makeAccessibleClick(() => handleSocialShare(item, "linkedin"))}
          className="more-item" tabIndex="0"
        >
          <ArticleLinkedIn />
        </div>
      )}
      {isMobile && networks.includes("instagram") && (
        <div
          onClick={makeAccessibleClick(() => handleSocialShare(item, "instagram"))}
          onKeyDown={makeAccessibleClick(() => handleSocialShare(item, "instagram"))}
          className="more-item" tabIndex="0"
        >
          <ArticleInstagram />
        </div>
      )}
    </div>
  );
};

const makeAccessibleClick = (handler) => {
  return (e) => {
    if (e.type === "click" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handler(e);
    }
  };
}

export default SocialShare;