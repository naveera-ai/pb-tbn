import PropTypes from "prop-types";
import Consumer from "fusion:consumer";

const AdvertiseWithUs = ({ customFields }) => {
  const { url, name, details } = customFields;

  return (
    <div className="col-xs-12" style={{ height: "200px", marginTop: "20px" }}>
      {/* Left column – PDF */}
      <div
        className="col-xs-5"
        onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
        style={{ cursor: "pointer" }}>
        <iframe
          width="100%"
          height="200px"
          title="2025 Media Kit PDF"
          src={url}
          style={{ border: "1px solid #ddd", pointerEvents: "none" }}
        />
      </div>

      {/* Right column – Text content */}
      <div className="col-xs-7">
        <h3
          style={{ color: "#1B62B7", cursor: "pointer" }}
          onClick={() => window.open(url, "_blank", "noopener,noreferrer")}>
          {name}
        </h3>
        <p style={{ fontSize: "14px" }}>{details}</p>
      </div>
    </div>
  );
};

AdvertiseWithUs.propTypes = {
  customFields: PropTypes.shape({
    url: PropTypes.string.tag({
      label: "Enter URL",
      defaultValue: true,
    }),
    name: PropTypes.string.tag({
      label: "Enter Name",
      defaultValue: true,
    }),
    details: PropTypes.string.tag({
      label: "Enter Details",
      defaultValue: true,
    }),
  }),
};

AdvertiseWithUs.label = "Advertise With Us";

export default Consumer(AdvertiseWithUs);
