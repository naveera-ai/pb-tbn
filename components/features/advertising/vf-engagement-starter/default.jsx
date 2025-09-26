import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { getAdTypeByName } from "../beacon-ad/_children/adTypes";
import { renderGptSlot } from "../beacon-ad/_children/renderGptSlot";
import "./style.scss";

const EngagementStarterWithTargetWatcher = ({ contentId }) => {
  const [isTargetReady, setIsTargetReady] = useState(false);
  const targetId = `viafoura-conversations-${contentId || "default-story-id"}`;
  const elementId = `viafoura-conversations-engagement`;

  useEffect(() => {
    const checkTargetExists = () => document.getElementById(targetId);

    if (checkTargetExists()) {
      setIsTargetReady(true);
      return;
    }

    const observer = new MutationObserver(() => {
      if (checkTargetExists()) {
        setIsTargetReady(true);
        observer.disconnect();
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [targetId]);

  useEffect(() => {
    if (!isTargetReady) return;

    const generateConversationStarterAd = (slotName) => {
      console.log(
        `generateConversationStarterAd: triggered with slotname: ${slotName}`
      );
      const config = getAdTypeByName("ViafouraAdditionalMediumRectangle");
      console.log(`renderGptSlot: triggered with config for vfe: ${config}`);
      renderGptSlot(slotName, config);
    };

    window.vfQ = window.vfQ || [];
    window.vfQ.push(() => {
      window.vf.$subscribe(
        "vf-ads",
        "requestConversationStarter",
        generateConversationStarterAd
      );
    });
  }, [isTargetReady]);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const widgetContainer = document.querySelector(
        ".vf-conversation-starter_container.vf-conversation-starter__content-wrapper"
      );
      if (widgetContainer) {
        widgetContainer.style.height = "270px";
        observer.disconnect(); // Stop observing once done
      }
    });

    // Observe the entire Viafoura container for changes
    const viafouraElement = document.querySelector(".viafoura");
    if (viafouraElement) {
      observer.observe(viafouraElement, {
        childList: true,
        subtree: true,
      });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="viafoura" id={elementId}>
      {!isTargetReady ? (
        <div className="vfes-placeholder">Loading ...</div>
      ) : (
        <vf-conversation-starter
          target={targetId}
          vf-container-id={contentId || "default-story-id"}
        />
      )}
    </div>
  );
};

EngagementStarterWithTargetWatcher.propTypes = {
  contentId: PropTypes.string.isRequired,
};

export default EngagementStarterWithTargetWatcher;
