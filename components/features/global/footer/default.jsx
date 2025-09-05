import "./footer.scss";
import footerImg from "~/resources/images/footer-img.svg";
import {footerPublicationSection, footerContactSection} from "~/config/footer-section-data";
import { staticLinks } from "~/config/static-links";
import BeaconLogo from "~/resources/icons/BeaconLogoBlack";
import { generatePath, findPublicationUrlByName } from "~/helpers/utils";

const Footer = () => {
  // Flatten all publications across counties
  const publications = footerPublicationSection;

  // Split into two columns (roughly half/half)
  const mid = Math.ceil(publications.length / 2);
  const col1 = publications.slice(0, 6);
  const col2 = publications.slice(6);
  return (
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
          {/* <div className="footerlinkcolumn1">
            <b className="aboutUs">CONTACT</b>
            <a
              href={staticLinks.helpChatLink}
              target="_blank"
              className="ourStory"
            >
              Help Chat
            </a>
            <a href={generatePath("/custserv")} className="ourStory">
              Customer Service
            </a>
            <a href={generatePath("/newstips")} className="ourStory">
              Submit a News Tip
            </a>
            <a href={generatePath("/contact")} className="ourStory">
              Contact
            </a>
          </div> */}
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
          {/* <div className="footerlinkcolumn2">
            <b className="aboutUs">PUBLICATIONS</b>
            <a
              href={generatePath(findPublicationUrlByName("St. Petersburg"))}
              className="ourStory"
            >
              St. Petersburg Beacon
            </a>
            <a
              href={generatePath(
                findPublicationUrlByName("Seminole & Beaches")
              )}
              className="ourStory"
            >
              Seminole & Beach Beacon
            </a>
            <a
              href={generatePath(
                findPublicationUrlByName("Belleair & Largo Bee")
              )}
              className="ourStory"
            >
              Belleair & Largo Bee
            </a>
            <a href="#" className="ourStory">
              Dunedin & Clearwater Beacon
            </a>
            <a href="#" className="ourStory">
              North Pinellas - Tarpon Springs Beacon
            </a>
            <a
              href={generatePath(
                findPublicationUrlByName("Palm Harbor, Safety Harbor & Oldsmar")
              )}
              className="ourStory"
            >
              Palm Harbor, Safety Harbor & Oldsmar Beacon
            </a>
          </div>
          <div className="footerlinkcolumn3">
            <a href="#" className="ourStory">
              Suncoast News
            </a>
            <a href="#" className="ourStory">
              Hernando Today
            </a>
            <a
              href={generatePath(findPublicationUrlByName("Land O’ Lakes"))}
              className="ourStory"
            >
              Land O' Lakes Beacon
            </a>
            <a
              href={generatePath(findPublicationUrlByName("Wesley Chapel"))}
              className="ourStory"
            >
              Wesley Chapel Beacon
            </a>
            <a
              href={generatePath(
                findPublicationUrlByName("Carrollwood, Westchase & Citrus Park")
              )}
              className="ourStory"
            >
              Carrollwood, Westchase & Citrus Park Beacon
            </a>
            <a
              href={generatePath(
                findPublicationUrlByName("New Tampa & Temple Terrace")
              )}
              className="ourStory"
            >
              New Tampa & Temple Terrace Beacon
            </a>
            <a
              href={generatePath(findPublicationUrlByName("CENTRO Tampa"))}
              className="ourStory"
            >
              CENTRO Tampa
            </a>
          </div> */}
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
  );
};

export default Footer;
