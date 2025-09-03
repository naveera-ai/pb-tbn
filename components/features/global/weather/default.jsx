import React from "react";
import PropTypes from "prop-types";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import PartyCloudIcon from "~/resources/images/icons/PartlyCloudy.svg";
import { getPublicationAndCategoryFromUrl } from "~/helpers/utils";
import "./style.scss";

const Weather = ({ customFields }) => {
  const { requestUri, request_path, deployment, contextPath } = useFusionContext();
  const currentPath = (requestUri || request_path || "/").split("?")[0];
  const publicationAndCategory = getPublicationAndCategoryFromUrl(requestUri);
  console.log("publicationAndCategory :: ", publicationAndCategory);
  let county = "hillsborough";
  county = publicationAndCategory.county;
  if(currentPath && currentPath === '/pinellas'){
    county = "pinellas";
  } else if(currentPath && currentPath === '/pasco'){
    county = "pasco";
  }else if(currentPath && currentPath === '/hillsborough'){
    county = "hillsborough";
  }else if(currentPath && currentPath === '/hernando'){
    county = "hernando";
  }
  

  // Fetch weather data
  const weatherData = useContent({
    source: "weather-currentconditions",
    query: { county },
    transform: (data) => data || {},
  });
  console.log("weatherData :: ", weatherData);
  let temperature = weatherData?.temperature?.value ?? null;
  const tempUnits = weatherData?.temperature?.unitCode ?? null;
  const weather = weatherData?.textDescription ?? null;
  const icon = weatherData?.iconShortName ?? null;

  if (temperature !== null && tempUnits?.includes("degC")) {
    temperature = (parseFloat(temperature) * 1.8 + 32).toFixed(0);
  }

  return (
    <>
      {temperature !== null && weather !== null && (
      <>
      <div className="beacon-weather-card">
        {/* <img 
          src={deployment(`${contextPath}/resources/images/icons/weather/${icon}.png`)} 
          alt="Weather Icon"
          onError={e => {
            const fallback = deployment(`${contextPath}/resources/images/icons/PartlyCloudy.svg`);
            if (e.target.src !== fallback) e.target.src = fallback;
          }}
        /> */}
        <img 
          src={PartyCloudIcon} 
          alt="Weather Icon"
          // onError={e => {
          //   const fallback = deployment(`${contextPath}/resources/images/icons/PartlyCloudy.svg`);
          //   if (e.target.src !== fallback) e.target.src = fallback;
          // }}
        />
        <div className="beacon-temperature"><p style={{ fontSize: "10px", margin: "0px" }}>{Math.floor(temperature)}° F, {weather}</p></div>
      </div>
      
      </>
      )}
    </>
  );
};

Weather.propTypes = {
  customFields: PropTypes.shape({
    county: PropTypes.string,
  }),
};

Weather.label = "Weather Widget";

export default Weather;