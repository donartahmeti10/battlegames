import React from "react";
import "./megamenu.scss";
import { FormattedMessage } from "react-intl";

const Gamesmg = () => {
  return (
    <div className="nav-megamenu games-megamenu">
      <div className="left-gm">
        <div className="boxes-gm">
          <div className="box-gm">
            <div className="bg1"></div>
            <div className="img1"></div>
            <p>Battle Arena: Legends</p>
          </div>
          <div className="box-gm">
            <div className="bg2"></div>
            <div className="img2"></div>
            <p>Battle Arena: Chess</p>
          </div>
          <div className="box-gm">
            <div className="bg3"></div>
            <div className="img3"></div>
            <p>War Arena: Titan Wars</p>
          </div>
          <div className="box-gm">
            <div className="bg4"></div>
            <div className="img4"></div>
            <p>Silent Space: Zero 1</p>
          </div>
        </div>
        <button className="btn3">
          <FormattedMessage id="games-text1" />
        </button>
      </div>
      <div className="right-gm">
        <div className="line1">
          <h4>
            <FormattedMessage id="cat-text1" />
          </h4>
          <ul>
            <li>
              <FormattedMessage
                id="cat-text2"
              />
            </li>
            <li>
              <FormattedMessage id="cat-text3" />
            </li>
            <li>
              <FormattedMessage
                id="cat-text4"
              />
            </li>
            <li>
              <FormattedMessage
                id="cat-text5"
              />
            </li>
            <li>
             Battle.Games
            </li>
          </ul>
        </div>

        <div className="line1">
          <h4>
            <FormattedMessage id="platform-text1" />
          </h4>
          <ul>
            <li>
              <FormattedMessage id="platform-text2" />
            </li>
            <li>
              <FormattedMessage id="platform-text3"  />
            </li>
            <li>
              <FormattedMessage id="platform-text4"  />
            </li>
            <li>
              <FormattedMessage
                id="platform-text5"
              />
            </li>
            <li>
              <FormattedMessage
                id="platform-text6"
              />
            </li>
            <li>
              <FormattedMessage
                id="platform-text7"
              />
            </li>
            <li>
              <FormattedMessage
                id="platform-text8"
              />
            </li>
          </ul>
        </div>

        <div className="line1">
          <h4>
            <FormattedMessage id="genres-text1" />
          </h4>
          <ul>
            <li>
              <FormattedMessage
                id="genres-text2"
              />
            </li>
            <li>
              <FormattedMessage id="genres-text3"  />
            </li>
            <li>
              <FormattedMessage
                id="genres-text4"
              />
            </li>
            <li>
              <FormattedMessage id="genres-text5" />
            </li>
            <li>
              <FormattedMessage
                id="genres-text6"
              />
            </li>
            <li>
              <FormattedMessage
                id="genres-text7"
              />
            </li>
            <li>
              <FormattedMessage
                id="genres-text8"
              />
            </li>
            <li>
              <FormattedMessage
                id="genres-text9"
              />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Gamesmg;
