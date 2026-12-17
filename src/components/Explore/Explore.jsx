import React from "react";
import "./explore.scss";
import { FormattedMessage } from "react-intl";
import { FaArrowRight } from "react-icons/fa6";
import Carousel from "react-elastic-carousel";
import useFetchGame from "./ExploreFetch";
import useFetchGift from "./ExploreFetch1";
import useFetchBlock from "./ExploreFetch2";

const Explore = () => {
  const gameData = useFetchGame();
  const giftData = useFetchGift();
  const blockData = useFetchBlock();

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
    <div className="explore-container">
      <h1 data-aos="fade-down">
        <FormattedMessage
          id="explore-text1"
        />
      </h1>
      <div data-aos="zoom-in" className="cards">
        <div className="card">
        <div className="line-text">
            <h3>
              <FormattedMessage
                id="explore-text2"
              />
            </h3>
            <div className="arrow">
              <h5>
                <FormattedMessage
                  id="view"
                />
              </h5>
              <FaArrowRight />
            </div>
          </div>
          <Carousel
            ref={carouselRef}
            onPrevStart={onPrevStart}
            onNextStart={onNextStart}
            disableArrowsOnEnd={false}
          >
            {gameData.map((props, index) => (
              <div key={index} className={props.cls}>
                <div className="card-menu">
                  {props.items.map((item, idx) => (
                    <div  key={idx} className="menu-item">
                      <div className="top-chosen">
                        <img
                          src={item.image}
                          className="image1"
                          alt={item.title}
                        />
                      </div>
                      <div className="line-game">
                        <h2>{item.title}</h2>
                        <p>{item.play}</p>
                        <small>{item.price}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Carousel>
        </div>

        <div data-aos="zoom-in" className="card">
        <div className="line-text">
            <h3>
              <FormattedMessage
                id="explore-text4"
              />
            </h3>
            <div className="arrow">
              <h5>
                <FormattedMessage
                  id="view"
                />
              </h5>
              <FaArrowRight />
            </div>
          </div>
         

          <Carousel
            ref={carouselRef}
            onPrevStart={onPrevStart}
            onNextStart={onNextStart}
            disableArrowsOnEnd={false}
          >
            {giftData.map((props, index) => (
              <div key={index} className={props.cls}>
                <div className="card-menu">
                  {props.items.map((item, idx) => (
                    <div key={idx} className="menu-item">
                      <div className="top-chosen">
                        <img
                          src={item.image}
                          className="image1"
                          alt={item.title}
                        />
                      </div>
                      <div className="line-game">
                        <h2>{item.title}</h2>
                        <p>{item.play}</p>
                        <small>{item.price}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Carousel>

        </div>

        <div data-aos="zoom-in" className="card">
        <div className="line-text">
            <h3>
              <FormattedMessage
                id="explore-text5"
                defaultMessage="Blockchain Items"
              />
            </h3>
            <div className="arrow">
              <h5>
                <FormattedMessage
                  id="view"
               />
              </h5>
              <FaArrowRight />
            </div>
          </div>
          <Carousel
            ref={carouselRef}
            onPrevStart={onPrevStart}
            onNextStart={onNextStart}
            disableArrowsOnEnd={false}
          >
            {blockData.map((props, index) => (
              <div key={index} className={props.cls}>
                <div className="card-menu">
                  {props.items.map((item, idx) => (
                    <div key={idx} className="menu-item">
                      <div className="top-chosen">
                        <img
                          src={item.image}
                          className="image1"
                          alt={item.title}
                        />
                      </div>
                      <div className="line-game">
                        <h2>{item.title}</h2>
                        <p>{item.play}</p>
                        <small>{item.price}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Carousel>
        </div>
        
      </div>
      <button className="btn3">
        <FormattedMessage id="visit" />
      </button>
    </div>
  );
};

export default Explore;
