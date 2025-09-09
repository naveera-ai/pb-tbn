import React from "react";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import "./style.scss";

const Obits = props => {
  const {
    customFields: { requestCount, returnCount, obitType, photoFirst }
  } = props;
  const obitsData = useContent({
    source: "legacy-obits",
    query: { requestCount, returnCount, obitType, photoFirst }
  });

  const defaultPhotoUrl =
    "https://www.legacy.com/media/tampabaytimes_profile.jpg";

  const obits = obitsData
    ? obitsData.map((obit, index) => {
        const { fullName, obituaryUrl, obituaryTextBrief, photoUrl } = obit;
        let img;
        if (photoUrl === "") {
          img = <img src={defaultPhotoUrl} height="130" width="130"></img>;
        } else if (photoUrl.indexOf("spotlight_candle.jpg") !== -1) {
          img = <img src={photoUrl} height="130" width="130"></img>;
        } else {
          img = <img src={photoUrl}></img>;
        }
        return (
          <div className="obitWrapper" key={`obits${index}`}>
            <a href={obituaryUrl}>
              <div className="obitImageWrapper">
                <div className="obitPhoto">{img}</div>
              </div>
              <div className="obitFullName">{fullName}</div>
              <div className="obitText">{obituaryTextBrief}...</div>
            </a>
          </div>
        );
      })
    : null;

  return <div className="obitsWrapper">{obits}</div>;
};

Obits.label = "Obits from Legacy.com";

Obits.propTypes = {
  customFields: PropTypes.shape({
    requestCount: PropTypes.number.tag({
      label: "Request count",
      description:
        "The number of Obits we request from Legacy, from which obits matching the rest of the request will be filtered"
    }),
    returnCount: PropTypes.number.tag({
      label: "Display count",
      description: "The maximum number of obits to display."
    }),
    obitType: PropTypes.oneOf(["Free", "Paid", "Free or Paid"]).tag({
      label: "Obit type"
    }),
    photoFirst: PropTypes.oneOf(["True", "False"]).tag({
      label: "Obits with photos first"
    })
  })
};

export default Consumer(Obits);
