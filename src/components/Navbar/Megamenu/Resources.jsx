import React from "react";
import "./megamenu.scss";
import { FormattedMessage } from "react-intl";

const Resources = () => {
  return (
    <div className="nav-megamenu resources-megamenu">
      <div className="left-res">
        <div className="pc"></div>
      </div>
      <div className="right-res">
        <div className="line1">
          <h4>
            <FormattedMessage id="product-text1" />
          </h4>
          <ul>
            <li>
              <FormattedMessage
                id="product-text2"
              />
            </li>
            <li>
              <FormattedMessage
                id="product-text3"
              />
            </li>
            <li>
              <FormattedMessage
                id="product-text4"
              />
            </li>
            <li>
              <FormattedMessage
                id="product-text5"
              />
            </li>
            <li>
              <FormattedMessage
                id="product-text6"
              />
            </li>
          </ul>
        </div>

        <div className="line1">
          <h4>
            <FormattedMessage id="explore-tex1" />
          </h4>
          <ul>
            <li>
              <FormattedMessage id="explore-tex2"  />
            </li>
            <li>
              <FormattedMessage id="explore-tex3" />
            </li>
            <li>
              <FormattedMessage id="explore-tex4"  />
            </li>
            <li>
              <FormattedMessage
                id="explore-tex5"
                defaultMessage="Accessibility"
              />
            </li>
            <li>
              <FormattedMessage id="explore-tex6"  />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Resources;
