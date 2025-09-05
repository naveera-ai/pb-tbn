import React, { Suspense } from "react";
import "./footer.scss";
import footerImg from "~/resources/images/footer-img.svg";
import {footerPublicationSection, footerContactSection} from "~/config/footer-section-data";
import BeaconLogo from "~/resources/icons/BeaconLogoBlack";
import { generatePath } from "~/helpers/utils";
const DataObject = React.lazy(() =>
  import("../../../../components/features/analytics/data-object/default")
);

const Footer = () => {
  // Flatten all publications across counties
  const publications = footerPublicationSection;

  // Split into two columns (roughly half/half)
  const mid = Math.ceil(publications.length / 2);
  const col1 = publications.slice(0, 6);
  const col2 = publications.slice(6);
  return (
    <>
    <div className="beacon-footer footer">
      <div className="btn-news-footer newsFooter container">
        <div className="heading">
          <a href={generatePath("")}>
            <BeaconLogo />
          </a>
        </div>
        <div className="footerlinkcolumnParent">
          <div className="footerlinkcolumn">
            <b className="aboutUs">SECTIONS</b>
            <div className="ourStory">Viewpoints</div>
            <a href={generatePath("/local-events")} className="ourStory">
              Events
            </a>
            <div className="ourStory">Submit an Event</div>
            <div className="ourStory">Photo Galleries</div>
            <div className="ourStory">Public Notices</div>
            <div className="ourStory">Obituaries</div>
          </div>
          <div className="footerlinkcolumn1">
            <b className="aboutUs">CONTACT</b>
            {footerContactSection.map((pub) => (
              <span>
              <a
                key={pub.url}
                href={pub.name == "Help Chat" ? pub.url : generatePath(pub.url)}
                className="ourStory"
              >
                {pub.name}
              </a>
              </span>
            ))}
          </div>
          <>
            <div className="footerlinkcolumn2">
              <b className="aboutUs">PUBLICATIONS</b>
              {col1.map((pub) => (
                <span>
                  <a
                    key={pub.url}
                    href={generatePath(pub.url)}
                    className="ourStory"
                  >
                    {pub.name}
                  </a>
                </span>
                
              ))}
            </div>
            <div className="footerlinkcolumn3">
              {col2.map((pub) => (
                <span>
                  <a
                    key={pub.url}
                    href={generatePath(pub.url)}
                    className="ourStory"
                  >
                    {pub.name}
                  </a>
                </span>
              ))}
            </div>
          </>
          <div className="footerlinkcolumn4">
            <img src={footerImg} />
          </div>
        </div>
        <div className="all-rights-reserved-parent">
          <div className="allRightsReserved">
            © {new Date().getFullYear()} All Rights Reserved
          </div>
          <div className="allRightsReserved">Times Publishing Company</div>
          <a
            href={generatePath("/privacy-policy")}
            className="allRightsReserved"
          >
            Privacy Policy
          </a>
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
