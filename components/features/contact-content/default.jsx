import "./contact.css";

const About = () => {
  return (
    <div className="beacon-contact-us">
      <div className="frame-parent">
        <b className="latest-news">Contact Us</b>
      </div>
      <div className="divider-icon"></div>
      <div className="contact-us-details">
        <div
          style={{
            color: "#2E1914",
            fontSize: 13,
            fontWeight: "500",
            wordWrap: "break-word",
            marginBottom: "30px",
          }}
        >
          The Beacon
          <br />
          9911 Seminole Blvd., Seminole, FL 33772
          <br />
          Phone: (727) 397-5563
        </div>
        <div
          style={{
            color: "#2E1914",
            fontSize: 13,
            fontWeight: "500",
            wordWrap: "break-word",
            marginBottom: "30px",
          }}
        >
          <b>Advertising</b>
          <br />
          To Place a Classified Ad
        </div>
        <div
          style={{
            color: "#2E1914",
            fontSize: 13,
            fontWeight: "500",
            wordWrap: "break-word",
            marginBottom: "30px",
          }}
        >
          <b>To Place a Display Ad </b>
          <br />
          dpleus@suncoastnews.com or (813) 448-9005
        </div>
        <div
          style={{
            color: "#2E1914",
            fontSize: 13,
            fontWeight: "500",
            wordWrap: "break-word",
            marginBottom: "30px",
          }}
        >
          <b>Editorial</b>
          <br />
          To contact an editor, email jcotey@tampabeacon.com
        </div>
      </div>
    </div>
  );
};

export default About;
