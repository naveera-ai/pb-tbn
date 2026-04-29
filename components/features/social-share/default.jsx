import React, { useState, useEffect } from "react";
import ArticleFacebook from "~/resources/icons/ArticleFacebook";
import ArticleLinkedIn from "~resources/icons/ArticleLinkedIn";
import ArticleInstagram from "~/resources/icons/ArticleInstagram";
import ArticleTwitter from "~/resources/icons/ArticleTwitter";
import properties from '../../../properties/index.json';

const SocialShare = ({ customFields, item }) => {
  const { networks } = customFields;

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const isMobileDevice = /iPhone|iPod|Android/i.test(navigator.userAgent) || (navigator.userAgent.includes("Mac") && "ontouchend" in document);
    setIsMobile(isMobileDevice);
  }, []);

  const handleSocialShare = (item, network) => {
    const canonicalUrl = item.canonical_url;
    const title = item.headlines?.basic || "";

    if (!canonicalUrl) return;

    const newPath = canonicalUrl && typeof canonicalUrl === "string"
      ? canonicalUrl.replace(/^\/photos/, "")
      : canonicalUrl || "";

    // Use window.location.origin so we always use the real live site domain.
    // canonical_website is an Arc XP site key (e.g. "beacon-media"), NOT a real domain.
    const siteOrigin =
      typeof window !== "undefined" ? window.location.origin : "";

    const fullUrl = `${siteOrigin}${newPath}`;
    const baseUrl = properties.SOCIAL_SHARE_BASE[network];

    if (!baseUrl) return;

    if (network === "instagram" && isMobile) {
      window.location.href = `${baseUrl}${encodeURIComponent(fullUrl)}`;
      setTimeout(() => {
        navigator.clipboard
          .writeText(fullUrl)
          .then(() =>
            console.log("Link copied! Share it on Instagram manually.")
          )
          .catch(() => console.log("Could not copy link."));
      }, 500);
      return;
    }

    let shareUrl;
    if (network === "twitter") {
      shareUrl = `${baseUrl}${encodeURIComponent(fullUrl)}&text=${encodeURIComponent(title)}`;
    } else if (network === "facebook") {
      // Append &quote= so Facebook's sharer.php displays the article headline
      shareUrl = `${baseUrl}${encodeURIComponent(fullUrl)}&quote=${encodeURIComponent(title)}`;
    } else {
      shareUrl = `${baseUrl}${encodeURIComponent(fullUrl)}`;
    }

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
          className="more-item" tabindex="0"
        >
          <ArticleFacebook />
        </div>
      )}
      {networks.includes("twitter") && (
        <div
          onClick={makeAccessibleClick(() => handleSocialShare(item, "twitter"))}
          onKeyDown={makeAccessibleClick(() => handleSocialShare(item, "twitter"))}
          className="more-item" tabindex="0"
        >
          <ArticleTwitter />
        </div>
      )}
      {networks.includes("linkedin") && (
        <div
          onClick={makeAccessibleClick(() => handleSocialShare(item, "linkedin"))}
          onKeyDown={makeAccessibleClick(() => handleSocialShare(item, "linkedin"))}
          className="more-item" tabindex="0"
        >
          <ArticleLinkedIn />
        </div>
      )}
      {isMobile && networks.includes("instagram") && (
        <div
          onClick={makeAccessibleClick(() => handleSocialShare(item, "instagram"))}
          onKeyDown={makeAccessibleClick(() => handleSocialShare(item, "instagram"))}
          className="more-item" tabindex="0"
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