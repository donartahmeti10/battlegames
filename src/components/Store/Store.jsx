import React from "react";
import "./store.scss";
import { FormattedMessage } from "react-intl";
import Carousel from "react-elastic-carousel";

const Store = () => {
  return (
    <div className="store">
      <h1>
        <FormattedMessage id="store-text1" />
      </h1>
      <div className="bg-store1"></div>
      <div className="top-store">
        <div className="left-top-store">
          <span>
            <FormattedMessage
              id="store-text2"
            />
          </span>
          <div className="boxes-store">
            <div className="box-store">
              <FormattedMessage id="store-text3" />
            </div>
            <div className="box-store">
              <FormattedMessage id="store-text4" />
            </div>
            <div className="box-store">
              <FormattedMessage id="store-text5"  />
            </div>
          </div>
        </div>
        <div className="right-top-store">
          <button className="btn">
            <FormattedMessage id="explore" />
          </button>
        </div>
      </div>
      <div className="middle-store">
        <div className="left-middle-store">
          <div data-aos="flip-up" className="box-middle">
            <div className="left-battle">
              <div className="bg-battle1"></div>
              <div className="img-battle1"></div>
            </div>
            <div className="right-battle">
              <p>
                <FormattedMessage
                  id="store-text6"
                />
              </p>
            </div>
          </div>
          <div data-aos="flip-up" className="box-middle">
            <div className="left-battle">
              <div className="bg-battle2"></div>
              <div className="img-battle2"></div>
            </div>
            <div className="right-battle">
              <p>
                <FormattedMessage
                  id="store-text7"
                />
              </p>
            </div>
          </div>
          <div data-aos="flip-up" className="box-middle">
            <div className="left-battle">
              <div className="bg-battle3"></div>
              <div className="img-battle3"></div>
            </div>
            <div className="right-battle">
              <p>
                <FormattedMessage
                  id="store-text8"
                />
              </p>
            </div>
          </div>
        </div>

        <div className="center-middle-store">
          <Carousel>
            <div className="items">
              <div className="image1"></div>
              <div className="icon1"></div>
            </div>
            <div className="items">
              <div className="image1"></div>
              <div className="icon1"></div>
            </div>
            <div className="items">
              <div className="image1"></div>
              <div className="icon1"></div>
            </div>
            <div className="items">
              <div className="image1"></div>
              <div className="icon1"></div>
            </div>
          </Carousel>
        </div>

        <div data-aos="fade-left" className="right-middle-store">
          <div className="sale">
            <div className="bg-sale"></div>
            <div className="sale-iteam">
              <div className="top-sale"></div>
              <h1>50%</h1>
              <span>
                <FormattedMessage
                  id="store-text9"
                />
              </span>
              <button className="btn1">
                <FormattedMessage id="shop" />
              </button>
              <div className="xbox"></div>
              <div className="end">
                <p>
                  <FormattedMessage
                    id="store-text10"                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Store;
