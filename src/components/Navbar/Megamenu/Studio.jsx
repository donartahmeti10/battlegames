import React from "react";
import "./megamenu.scss";
import { FormattedMessage } from "react-intl";

const Studio = () => {
  return (
    <div className="nav-megamenu studio-megamenu">
      <div className="left-studio">
        <div className="image"></div>
        <button className="btn3">
          <FormattedMessage
            id="studio-text1"
          />
        </button>
      </div>
      <div className="right-studio">
        <div className="line1">
          <h4>
            <FormattedMessage id="studio-text2" />
          </h4>
          <ul>
            <li>
              <FormattedMessage id="studio-text3" />
            </li>
            <li>
              <FormattedMessage id="studio-text4"  />
            </li>
            <li>
              <FormattedMessage
                id="studio-text5"
              />
            </li>
            <li>
              <FormattedMessage
                id="studio-text6"
              />
            </li>
          </ul>
        </div>

        <div className="line1">
          <h4>
            <FormattedMessage
              id="studio-text7"
            />
          </h4>
          <ul>
            <li>
              <FormattedMessage id="studio-text8" />
            </li>
            <li>
              <FormattedMessage id="studio-text9"  />
            </li>
            <li>
              <FormattedMessage
                id="studio-text10"
              />
            </li>
            <li>
              <FormattedMessage
                id="studio-text11"
              />
            </li>
            <li>
              <FormattedMessage
                id="studio-text13"
              />
            </li>
          </ul>
        </div>

        <div className="line1">
          <h4>
            <FormattedMessage id="studio-text12" />
          </h4>
          <ul>
            <li>
              <FormattedMessage
                id="studio-text15"
              />
            </li>
            <li>
              <FormattedMessage
                id="studio-text16"
              />
            </li>
            <li>
              <FormattedMessage id="studio-text17" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Studio;
