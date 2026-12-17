import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchGift = () => {
  const [giftData, setGiftData] = useState([]);
  const language = useSelector((state) => state.language.language);

  const getApiLinkForLanguage = (language) => {
    switch (language) {
      case "en-GB":
        return `/API/Gift.json`;
      case "sq-AL":
        return `/API/Gift-AL.json`;
      case "de-DE":
        return `/API/Gift-DE.json`;
      default:
        return `/API/Gift.json`;
    }
  };

  useEffect(() => {
    const getGiftData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setGiftData(response.data);
      } catch (error) {
        console.error("Error fetching gift data:", error);
      }
    };

    getGiftData();
  }, [language]);

  return giftData;
};

export default useFetchGift;
