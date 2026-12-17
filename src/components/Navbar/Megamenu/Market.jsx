import React from "react";
import "./megamenu.scss";
import { FormattedMessage } from "react-intl";

const Market = () => {
  return (
    <div className="nav-megamenu market-megamenu">
      <div className="left-market">
        <div className="bg1"></div>
        <button className="btn3">
          <FormattedMessage
            id="text-market1"
            defaultMessage="View marketplace"
          />
        </button>
      </div>
      <div className="right-market">
        <div className="market">
          <div className="line1">
            <h3>
              <FormattedMessage id="text-market2"  />
            </h3>
            <div className="box">
              <div className="img1"></div>
              <div className="right-box">
                <h2>RAW V2</h2>
                <small>Counter Strike: Global Offensive</small>
                <span>$5.99</span>
              </div>
            </div>
            <div className="box">
              <div className="img2"></div>
              <div className="right-box">
                <h2>Bata Axe</h2>
                <small>War Arena: Titan Wars</small>
                <span>$15.99</span>
              </div>
            </div>
            <div className="box">
              <div className="img3"></div>
              <div className="right-box">
                <h2>Space Shooting Spacecraft</h2>
                <small>Silent Space</small>
                <span>$160.00</span>
              </div>
            </div>
          </div>

          <div className="line1">
            <h3>
              <FormattedMessage id="text-mark1"  />
            </h3>
            <div className="box">
              <div className="img4"></div>
              <div className="right-box">
                <h2>$100.00 PlayStationStore</h2>
                <small>
                  <FormattedMessage
                    id="automatic"
                  />
                </small>
                <span>$89.99</span>
              </div>
            </div>
            <div className="box">
              <div className="img5"></div>
              <div className="right-box">
                <h2>$15.00 Xbox Gift Card</h2>
                <small>
                  <small>
                    <FormattedMessage
                      id="instant"
                    />
                  </small>
                </small>
                <span>$13.50</span>
              </div>
            </div>
            <div className="box">
              <div className="img6"></div>
              <div className="right-box">
                <h2>$10.00 Steam Gift Card</h2>
                <small>
                  <small>
                    <FormattedMessage
                      id="automatic"
                    />
                  </small>
                </small>
                <span>$8.50</span>
              </div>
            </div>
          </div>

          <div className="line1">
            <h3>
              <FormattedMessage
                id="text-mark2"
              />
            </h3>
            <div className="box">
              <div className="img7"></div>
              <div className="right-box">
                <h2>War Factory</h2>
                <small>NFT</small>
                <span>$150.00</span>
              </div>
            </div>
            <div className="box">
              <div className="img8"></div>
              <div className="right-box">
                <h2>Ultimate Fox 34</h2>
                <small>NFT</small>
                <span>$40.99</span>
              </div>
            </div>
            <div className="box">
              <div className="img9"></div>
              <div className="right-box">
                <h2>Arcade Land</h2>
                <small>NFT</small>
                <span>$300.99</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Market;
