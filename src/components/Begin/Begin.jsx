import React, { useState } from "react";
import "./begin.scss";
import { FormattedMessage } from "react-intl";
import { IoIosSearch } from "react-icons/io";

const Begin = () => {
  const [email, setEmail] = useState("");
  return (
    <div className="begin-container">
      <div className="lines"></div>
      <div className="left-begin">
        <h1 data-aos="fade-right">
          <FormattedMessage
            id="begin-text1"
          />
        </h1>
        <span data-aos="fade-left">
          <FormattedMessage
            id="begin-text2"
          />
        </span>
        <div data-aos="fade-right" className="line">
          <button className="btn">
            <FormattedMessage id="free" />
          </button>
          <div className="email-container">
            <span>
              <IoIosSearch />
            </span>
            <FormattedMessage
              id="enter-your-email1"
            >
              {(msg) => (
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={msg}
                />
              )}
            </FormattedMessage>
          </div>
        </div>
      </div>
      <div className="right-begin">
        <div className="bg1"></div>
        <div className="bg1-shadow"></div>
        <div className="bg2" data-aos="fade-left"></div>
        <div className="line1"></div>
        <div className="bg-card1" ></div>
        <div className="img-card1" data-aos="fade-right"></div>
        <div className="bg-card2"></div>
        <div className="img-card2" data-aos="fade-right"></div>
        <div className="bg-card3"></div>
        <div className="img-card3" data-aos="fade-right"></div>
        <div className="bg-card4"></div>
        <div className="img-card4" data-aos="fade-right"></div>
      </div>
    </div>
  );
};

export default Begin;
