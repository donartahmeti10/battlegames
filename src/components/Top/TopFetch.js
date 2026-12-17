import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchTop = () => {
  const [topData, setTopData] = useState([]);
  const language = useSelector((state) => state.language.language);

  const getApiLinkForLanguage = (language) => {
    switch (language) {
      case "en-GB":
        return `/API/Top-Games.json`;
      case "sq-AL":
        return `/API/Top-Games-AL.json`;
      case "de-DE":
        return `/API/Top-Games-DE.json`;
      default:
        return `/API/Top-Games.json`;
    }
  };

  useEffect(() => {
    const getChosenData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setTopData(response.data);
      } catch (error) {
        console.error("Error fetching top data:", error);
      }
    };

    getChosenData();
  }, [language]);

  return topData;
};

export default useFetchTop;
