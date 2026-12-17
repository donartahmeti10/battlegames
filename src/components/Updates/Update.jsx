import React from "react";
import "./update.scss";
import { FormattedMessage } from "react-intl";
import Carousel from "react-elastic-carousel";
import useFetchUpdate from "./UpdateFetch";

const Update = () => {
  const updateData = useFetchUpdate();

  return (
    <div className="update-container">
      <h1 data-aos="fade-down">
        <FormattedMessage id="update-text1" />
      </h1>
      <Carousel>
        <div data-aos="zoom-in-up" className="box-update">
          {updateData.map((props, index) => (
            <div key={index} className={props.cls}>
              <div className="card-menu">
                {props.items.map((item, idx) => (
                  <div key={idx} className="menu-item">
                    <div className="top-update">
                      <h2>{item.title}</h2>
                      <small>{item.date}</small>
                    </div>
                    <div className="line-update">
                      <div className="left-update">
                        <p>{item.paragraf}</p>
                        <button className="btn">{item.button}</button>
                      </div>
                      <div className="right-update">
                        <img
                          src={item.image}
                          className="image1"
                          alt={item.title}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Carousel>
      <button data-aos="fade-up" className="btn3">
        <FormattedMessage id="view" defaultMessage="View all" />
      </button>
    </div>
  );
};

export default Update;
