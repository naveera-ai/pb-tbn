import React, { Suspense } from "react";
import "./footer.scss";
import footerImg from "~/resources/images/footer-img.svg";
import { sections } from "~/config/section-data";
import {
  footerContactSection,
  // footerStatic,
} from "~/config/footer-section-data";
import BeaconLogo from "~/resources/images/BeaconLogoBlack.svg";
import { generatePath } from "~/helpers/utils";
import openPrivacySettings from "~/components/global/usercentrics-cmp/openPrivacySettings";
const DataObject = React.lazy(
  () => import("../../../../components/features/analytics/data-object/default"),
);

const Footer = () => {
  // Flatten all publications across counties
  const publications = sections
    .filter((section) => section.type === "county")
    .flatMap((county) => {
      if (county.publication) {
        return county.publication.map((pub) => ({
          name: pub.name,
          url: pub.url,
          order: pub.order ?? 999,
        }));
      }
      return [];
    });

  publications.sort((a, b) => a.order - b.order);

  // Split into two columns (roughly half/half)
  const mid = Math.ceil(publications.length / 2);
  const col1 = publications.slice(0, mid);
  const col2 = publications.slice(mid);
  return (
    <>
      <div className="beacon-footer footer">
        <div className="btn-news-footer newsFooter container">
          <div className="heading">
            <a href={generatePath("")}>
              <img src={BeaconLogo} />
            </a>
          </div>
          <div className="footerlinkcolumnParent">
            <div className="footerlinkcolumn">
              <b className="aboutUs">SECTIONS</b>
              <div className="beacon-footerlink-list">
                <span>
                  <a href={generatePath("/viewpoints")} className="ourStory">
                    Viewpoints
                  </a>
                </span>
              </div>
              <div className="beacon-footerlink-list">
                <span>
                  <a href={generatePath("/arts-entertainment-calendar")} className="ourStory">
                    Events
                  </a>
                </span>
              </div>
              <div className="beacon-footerlink-list">
                <span>
                  <a
                    href="https://new.evvnt.com/?with_navbar&force_snap_sell&partner=TBNWEEKLY&publisher_url:tbnweekly.com#/quick"
                    className="ourStory"
                    target="_blank"
                    rel="noopener noreferrer">
                    Submit an Event
                  </a>
                </span>
              </div>
              <div className="beacon-footerlink-list">
                <span>
                  <a href={generatePath("/gallery")} className="ourStory">
                    Photo Galleries
                  </a>
                </span>
              </div>
              {/* <div className="beacon-footerlink-list">
                <span>
                  <a href={footerStatic.publicNotices} className="ourStory">
                    Public Notices
                  </a>
                </span>
              </div> */}
              <div className="beacon-footerlink-list">
                <span>
                  <a href={generatePath("/obituaries")} className="ourStory">
                    Obituaries
                  </a>
                </span>
              </div>
            </div>
            <div className="footerlinkcolumn1">
              <b className="aboutUs">CONTACT</b>
              {footerContactSection.map((pub) => (
                <div className="beacon-footerlink-list">
                  <span>
                    <a
                      key={pub.url}
                      href={
                        pub.name == "Help Chat"
                          ? pub.url
                          : generatePath(pub.url)
                      }
                      className="ourStory">
                      {pub.name}
                    </a>
                  </span>
                </div>
              ))}
            </div>
            <>
              <div className="footerlinkcolumn2">
                <b className="aboutUs">PUBLICATIONS</b>
                {col1.map((pub) => (
                  <div className="beacon-footerlink-list" key={pub.url}>
                    <span>
                      <a href={generatePath(pub.url)} className="ourStory">
                        {pub.name}
                      </a>
                    </span>
                  </div>
                ))}
              </div>
              <div className="footerlinkcolumn3">
                {col2.map((pub) => (
                  <div className="beacon-footerlink-list" key={pub.url}>
                    <span>
                      <a href={generatePath(pub.url)} className="ourStory">
                        {pub.name}
                      </a>
                    </span>
                  </div>
                ))}
              </div>
            </>
            <div className="footerlinkcolumn4">
              <img src={footerImg} style={{ background: "#FFFFFF" }} />
            </div>
          </div>
          <div className="all-rights-reserved-parent">
            <div className="footer-copyright-group">
              <div className="allRightsReserved">
                © {new Date().getFullYear()} All Rights Reserved
              </div>
              <div className="allRightsReserved">Times Publishing Company</div>
            </div>
            <div className="footer-legal-links">
              <a
                href={generatePath("/privacy-policy")}
                className="allRightsReserved">
                Privacy Policy
              </a>
              <a
                href="#"
                className="allRightsReserved"
                onClick={openPrivacySettings}>
                Customize Privacy
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Load DataObject after Footer */}
      <Suspense fallback={null}>
        <DataObject />
      </Suspense>
    </>
  );
};
export default Footer;
