import React from "react";
import "./place.scss";
import { FormattedMessage } from "react-intl";

const Place = () => {
  return (
    <div className="place-container">
      <div className="left-place">
        <h1 data-aos="fade-left">
          <FormattedMessage
            id="place-text1"
          />
        </h1>
        <p data-aos="fade-right">
          <FormattedMessage
            id="place-text2"
          />
        </p>
        <button data-aos="fade-left" className="btn">
          <FormattedMessage id="learn" />
        </button>
      </div>
      <div data-aos="fade-left" className="right-place">
        <div className="box">
        <div className="img1"></div>
        <div className="img2"></div>
        </div>
      </div>
    </div>
  );
};

export default Place;
