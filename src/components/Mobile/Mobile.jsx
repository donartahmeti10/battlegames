import React from "react";
import "./mobile.scss";
import { FormattedMessage } from "react-intl";

const Mobile = () => {
  return (
    <div className="mobile-container">
      <div className="text-mb">
        <h1 data-aos="fade-down">
          <FormattedMessage
            id="mobile-text1"
          />
        </h1>
        <p>
          <FormattedMessage
            id="mobile-text2"
          />
        </p>
        <div data-aos="fade-up" className="line-app">
          <div className="app1" />
          <div className="app2" />
        </div>
      </div>
      <div className="mobile">
        <div className="bg"></div>
        <div className="shadow-mobile"></div>
        <div className="mini-shadow"></div>
        <div className="bg-mobile"></div>
        <div data-aos="flip-up" className="mobile-image"></div>
      </div>
    </div>
  );
};

export default Mobile;
