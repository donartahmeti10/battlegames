import React from "react";
import "./top-games.scss";
import { FormattedMessage } from "react-intl";
import Carousel from "react-elastic-carousel";
import useFetchTop from "./TopFetch";

const Topgames = () => {
  const useData = useFetchTop();

  const carouselRef = React.useRef(null);
  const onNextStart = (currentItem, nextItem) => {
    if (currentItem.index === nextItem.index) {
      carouselRef.current.goTo(0);
    }
  };
  const onPrevStart = (currentItem, nextItem) => {
    if (currentItem.index === nextItem.index) {
      carouselRef.current.goTo("single-slide".length);
    }
  };

  return (
    <div className="top-container">
      <div className="shadow"></div>
      <h1>
        <FormattedMessage id="topgames-text1" />
      </h1>
      <Carousel
        ref={carouselRef}
        onPrevStart={onPrevStart}
        onNextStart={onNextStart}
        disableArrowsOnEnd={false}
      >
        {useData.map((props, index) => (
          <div key={index} className={props.cls}>
            <div data-aos="flip-down" className="card-menu">
              {props.items.map((item, idx) => (
                <div  key={idx} className="menu-item">
                  <div className="top-chosen">
                    <img src={item.img} className="image1" alt={item.title} />
                  </div>
                  <div className="bottom-chosen">
                    <div className="line-text">
                      <h2>{item.title}</h2>
                      <p>{item.game}</p>
                      <div className="line-discount">
                        <small>{item.discount}</small>
                        <h4>{item.price}</h4>
                        <h6>{item.price1}</h6>
                        <div className={item.item}>
                          <h5>{item.percent}</h5>
                        </div>
                      </div>
                    </div>
                    <div className="right-button">
                      <button className="btnn">{item.button}</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button data-aos="fade-up" className="btn3">
              <FormattedMessage id="view" />
            </button>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Topgames;
