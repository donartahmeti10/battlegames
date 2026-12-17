import React from "react";
import "./enjoy.scss";
import { FormattedMessage } from "react-intl";

const Enjoy = () => {
  return (
    <div className="enjoy-container">
      <div className="shadow-enjoy" />
      <div className="enjoy">
        <div className="left-enjoy">
          <h1 data-aos="fade-right">
            <FormattedMessage id="enjoy-text1" />
          </h1>
          <p>
            <FormattedMessage id="enjoy-text2" />
          </p>
          <button data-aos="fade-right" className="btnn">
            <FormattedMessage id="view" />
          </button>
        </div>
        <div className="right-enjoy">
          <div className="img1"></div>
        </div>
        <div className="cards-enjoy">
          <div data-aos="flip-left" className="card-enjoy">
            <div className="image1"></div>
            <div className="right-card">
              <span>
                <FormattedMessage id="enjoy-text3" />
              </span>
              <small>
                <FormattedMessage id="enjoy-text4" />
              </small>
            </div>
          </div>
          <div data-aos="flip-left" className="card-enjoy">
            <div className="image2"></div>
            <div className="right-card">
              <span>
                <FormattedMessage
                  id="enjoy-text5"
                />
              </span>
              <small>
                <FormattedMessage id="enjoy-text4" />
              </small>
            </div>
          </div>
          <div data-aos="flip-left" className="card-enjoy">
            <div className="image3"></div>
            <div className="right-card">
              <span>
                <FormattedMessage id="enjoy-text7"  />
              </span>
              <small>
                <FormattedMessage id="enjoy-text4"  />
              </small>
            </div>
          </div>
          <div data-aos="flip-left" className="card-enjoy">
            <div className="image4"></div>
            <div className="right-card">
              <span>
                <FormattedMessage id="enjoy-text9" />
              </span>
              <small>
                <FormattedMessage id="enjoy-text4" />
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enjoy;
