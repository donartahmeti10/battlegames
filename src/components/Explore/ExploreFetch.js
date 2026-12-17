import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchGame = () => {
  const [gameData, setGameData] = useState([]);
  const language = useSelector((state) => state.language.language);

  const getApiLinkForLanguage = (language) => {
    switch (language) {
      case "en-GB":
        return `/API/Game.json`;
      case "sq-AL":
        return `/API/Game-AL.json`;
      case "de-DE":
        return `/API/Game-DE.json`;
      default:
        return `/API/Game.json`;
    }
  };

  useEffect(() => {
    const getGameData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setGameData(response.data);
      } catch (error) {
        console.error("Error fetching game data:", error);
      }
    };

    getGameData();
  }, [language]);

  return gameData;
};

export default useFetchGame;
