import React from "react";
import "./megamenu.scss";
import { FormattedMessage } from "react-intl";
import { MdForum } from "react-icons/md";
import { IoIosHelpCircle } from "react-icons/io";
import { IoLogoDiscord } from "react-icons/io5";
import { FaRedditAlien } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTwitch } from "react-icons/fa";

const Community = () => {
  return (
    <div className="nav-megamenu community-megamenu">
      <div className="left-community">
        <h3>
          <FormattedMessage
            id="text-community1"
          />
        </h3>
        <span>
          <FormattedMessage
            id="text-community2"
          />
        </span>
        <small>
          <FormattedMessage id="text-community3" />
        </small>
      </div>
      <div className="right-community">
        <h3>
          <FormattedMessage
            id="text-community4"
          />
        </h3>
        <div className="boxes-community">
          <div className="item">
            <div className="box-community">
              <MdForum />
            </div>
            <p>
              <FormattedMessage id="text-community5" />
            </p>
          </div>
          <div className="item">
            <div className="box-community">
              <IoIosHelpCircle />
            </div>
            <p>
              <FormattedMessage
                id="text-community6"
              />
            </p>
          </div>
          <div className="item">
            <div className="box-community">
              <IoLogoDiscord />
            </div>
            <p>
            Discord
            </p>
          </div>
          <div className="item">
            <div className="box-community">
              <FaRedditAlien />
            </div>
            <p>
            Reddit
            </p>
          </div>
          <div className="item">
            <div className="box-community">
              <FaYoutube />
            </div>
            <p>
            YouTube
            </p>
          </div>
          <div className="item">
            <div className="box-community">
              <FaTwitch />
            </div>
            <p>
            Twitch
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
