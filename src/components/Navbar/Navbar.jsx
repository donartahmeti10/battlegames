import React, { useState, useEffect } from "react";
import "./navbar.scss";
import { Link } from "react-router-dom";
import { AiOutlineMenu } from "react-icons/ai";
import MobileNav from "./Mobilenav";
import { FormattedMessage } from "react-intl";
import { IoPersonOutline } from "react-icons/io5";
import Studio from "./Megamenu/Studio";
import Gamesmg from "./Megamenu/Gamesmg";
import Resources from "./Megamenu/Resources";
import Community from "./Megamenu/Community";
import Market from "./Megamenu/Market";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = window.pageYOffset;
      setIsScrolled(scrollHeight > 25 ? true : false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={isScrolled ? "nav-scroll" : ""}>
      <div className="box">
        <div className="nav-logo"></div>
        <Link
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
          to="/"
          className="host"
        >
          <FormattedMessage id="nav-text1" defaultMessage="Battle.Games" />
        </Link>
      </div>

      <div className="nav-links">
        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <p>
              <FormattedMessage id="nav-text2" />
            </p>
          </Link>
          <Studio />
          <div className="line"></div>
        </div>

        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <p>
              <FormattedMessage id="nav-text3" />
            </p>
          </Link>
          <Gamesmg />
          <div className="line"></div>
        </div>
        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <p>
              <FormattedMessage id="nav-text4" />
            </p>
          </Link>
          <Market />
          <div className="line"></div>
        </div>
        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <p>
              <FormattedMessage id="nav-text5" />
            </p>
          </Link>
          <Community />
          <div className="line"></div>
        </div>
        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <p>
              <FormattedMessage id="nav-text6" />
            </p>
          </Link>
          <Resources />
          <div className="line"></div>
        </div>
        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <div className="nav-logo1"></div>
            <p>
              <FormattedMessage id="nav-text7" />
            </p>
          </Link>
        </div>
      </div>

      <div className="nav-right">
        <IoPersonOutline />
        <Link to="/" className="first-button">
          <FormattedMessage id="login" />
        </Link>
        <Link to="/" className="btn ">
          <div className="nav-logo"></div>
          <FormattedMessage id="download" />
        </Link>
      </div>
      {showSidebar ? (
        <MobileNav closeSidebar={() => setShowSidebar(false)} />
      ) : null}
      <button className="menu-button" onClick={() => setShowSidebar(true)}>
        <AiOutlineMenu />
      </button>
    </nav>
  );
};

export default Navbar;
