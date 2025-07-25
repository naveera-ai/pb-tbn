import "./footer.css";
import image9 from "../../../../resources/images/BM.svg";
import footerImg from "../../../../resources/images/footer-img.svg";
import { ENVIRONMENT } from "fusion:environment";

const Footer = () => {
  const generatePath = (path, query = "") => {
    const basePath =
      ENVIRONMENT === "tbt-sandbox-1eb7f515" || ENVIRONMENT === "localhost"
        ? "/pf"
        : "";
    return `${basePath}${path}/?_website=beacon-media&mxId=${
      ENVIRONMENT === "localhost" ? "00000000" : "1eb7f515"
    }`;
  };
  return (
    <div className="beacon-footer footer">
      <div className="btn-news-footer newsFooter container">
        <div className="heading">
          <div className="logo">
            <div className="logo1">
              <div className="rectangleParent">
                <div className="frameChild" />
                <a href={generatePath("/")}>
                  <b className="beaconMedia">Beacon Media</b>
                  <img className="bmIcon" alt="" src={image9} />{" "}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="footerlinkcolumnParent">
          <div className="footerlinkcolumn">
            <b className="aboutUs">SECTIONS</b>
            <div className="ourStory">Opinions</div>
            <div className="ourStory">Events</div>
            <div className="ourStory">Submit an Event</div>
            <div className="ourStory">Photo Galleries</div>
            <div className="contact1">Public Notices</div>
            <div className="ourStory">Obituaries</div>
          </div>
          <div className="footerlinkcolumn1">
            <b className="aboutUs">CONTACT</b>
            <div className="ourStory">Help Chat</div>
            <div className="ourStory">Customer Service</div>
            <div className="ourStory">Submit a News Tip</div>
            <div className="ourStory">Contact</div>
          </div>
          <div className="footerlinkcolumn2">
            <b className="aboutUs">PUBLICATIONS</b>
            <div className="ourStory">St. Petersburg Beacon</div>
            <div className="ourStory">Seminole & Beach Beacon</div>
            <div className="ourStory">Belleair & Largo Bee</div>
            <div className="ourStory">Dunedin & Clearwater Beacon</div>
            <div className="ourStory">
              North Pinellas - Tarpon Springs Beacon
            </div>
            <div className="ourStory">
              Palm Harbor, Safety Harbor & Oldsmar Beacon
            </div>
          </div>
          <div className="footerlinkcolumn3">
            <div className="ourStory">Suncoast News</div>
            <div className="ourStory">Hernando Today</div>
            <div className="ourStory">Land O' Lakes Beacon</div>
            <div className="ourStory">Wesley Chapel Beacon</div>
            <div className="ourStory">
              Carrollwood, Westchase & Citrus Park Beacon
            </div>
            <div className="ourStory">New Tampa & Temple Terrace Beacon</div>
            <div className="ourStory">CENTRO Tampa</div>
          </div>
          <div className="footerlinkcolumn4">
            <img className="" alt="" src={footerImg} />
          </div>
        </div>
        <div className="allRightsReservedParent">
          <div className="allRightsReserved">
            © {new Date().getFullYear()} All Rights Reserved
          </div>
          <div className="allRightsReserved">Times Publishing Company</div>
          <div className="allRightsReserved">Privacy Policy</div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
