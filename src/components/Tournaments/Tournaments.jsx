import React from "react";
import "./tournaments.scss";
import { FormattedMessage } from "react-intl";
import Carousel from "react-elastic-carousel";
import useFetchTour from "./TourFetch";

const Tournaments = () => {
  const useData = useFetchTour();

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
    <div className="container">
      <h1>
        <FormattedMessage id="tour-text1" />
      </h1>
      <Carousel
        ref={carouselRef}
        onPrevStart={onPrevStart}
        onNextStart={onNextStart}
        disableArrowsOnEnd={false}
      >
        {useData.map((props, index) => (
          <div key={index} className={props.cls}>
            <div className="card-menu">
              {props.items.map((item, idx) => (
                <div data-aos="flip-up" key={idx} className="menu-item">
                  <div  className="top-chosen">
                    <img src={item.image} className="image1" alt={item.title} />
                  </div>
                  <div className="bottom-chosen">
                    <div className="line-text">
                      <div className="first-line">
                        <h2>{item.title}</h2>
                        <div className="xbox-circle">
                          <img
                            src={item.play}
                            className="image2"
                            alt={item.title}
                          />
                        </div>
                      </div>
                      <div className="line-2">
                        <img
                          src={item.person}
                          className="image3"
                          alt={item.title}
                        />
                        <h4>{item.active}</h4>
                      </div>
                      <h6>{item.starting}</h6>
                      <div className="start">
                        <div className="left-start">
                          <div className="boxes-days">
                            <div className="box-days">{item.number1}</div>
                            <small>:</small>
                            <div className="box-days">{item.number2}</div>
                            <small>:</small>
                            <div className="box-days">{item.number3}</div>
                          </div>

                          <div className="boxes-numbers">
                            <p>{item.days}</p>
                            <p>{item.hours}</p>
                            <p>{item.mins}</p>
                          </div>
                        </div>
                        <div className="right-start">
                          <div className="pent">
                            <img
                              src={item.trophy}
                              className="image4"
                              alt={item.title}
                            />
                          </div>
                          <div className="score">
                            <small>{item.score}</small>
                          </div>
                        </div>
                      </div>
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

export default Tournaments;
