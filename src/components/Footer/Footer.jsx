import React, { useState } from "react";
import "./footer.scss";
import { Link } from "react-router-dom";
import { FormattedMessage } from "react-intl";
import { MdOutlineMail } from "react-icons/md";
import { DataFooter } from "./data";
import SelectLanguange from "../SelectLanguage/SelectLanguage";

const Footer = (props) => {
  const [email, setEmail] = useState("");
  return (
    <footer>
      <div className="middle-footer">
        <div className="left-footer">
          <Link to="/" className="battle">
            <div className="icon-battle"></div>
            <h2>
              <FormattedMessage id="battle" defaultMessage="Battle.Games" />
            </h2>
          </Link>
          <p>
            <FormattedMessage id="footer-left-text1" />
          </p>
          <div className="email-container">
            <span>
              <MdOutlineMail />
            </span>
            <FormattedMessage id="enter-your-email">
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
            <button className="btn">
              <FormattedMessage id="subscribe" />
            </button>
          </div>
        </div>
        <div className="right-footer">
          {DataFooter.map((props) => {
            return (
              <div className="links" key={props.id}>
                <h6>{props.title}</h6>
                <ul>
                  {props.links.map((li) => {
                    return <Link to={li.to}>{li.link}</Link>;
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bottom-footer">
        <div className="left-bottom">
          <h3>
            <FormattedMessage
              id="footer-bottom1"
            />
          </h3>
        </div>
        <div className="middle-bottom">
          <h3>
            <FormattedMessage
              id="footer-bottom2"
            />
          </h3>
          <div className="circle"></div>
          <h3>
            <FormattedMessage
              id="footer-bottom3"
            />
          </h3>
        </div>
        <div className="right-bottom">
          <SelectLanguange
            setLanguage={props.setLanguage}
            language={props.language}
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
