import React from "react";
import "./engine.scss";
import { FormattedMessage } from "react-intl";

const Engine = () => {
  return (
    <div className="engine">
      <div className="left-engine">
        <div className="circle">
          <div className="img1"></div>
        </div>
        <h1 data-aos="fade-right">
          <FormattedMessage
            id="engine-text1"
          />
        </h1>
        <p data-aos="fade-left">
          <FormattedMessage
            id="engine-text2"
          />
        </p>
        <button data-aos="fade-right" className="btn">
          <FormattedMessage id="learn" />
        </button>
      </div>
      <div className="right-engine">
        <div className="bg1"></div>
        <div className="shadow"></div>
        <div data-aos="fade-left" className="character"></div>
      </div>
    </div>
  );
};

export default Engine;
