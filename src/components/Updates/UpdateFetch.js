import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchUpdate = () => {
  const [upData, setUpData] = useState([]);
  const language = useSelector((state) => state.language.language);

  const getApiLinkForLanguage = (language) => {
    switch (language) {
      case "en-GB":
        return `/API/Update.json`;
      case "sq-AL":
        return `/API/Update-AL.json`;
      case "de-DE":
        return `/API/Update-DE.json`;
      default:
        return `/API/Update.json`;
    }
  };

  useEffect(() => {
    const getUpData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setUpData(response.data);
      } catch (error) {
        console.error("Error fetching update data:", error);
      }
    };

    getUpData();
  }, [language]);

  return upData;
};

export default useFetchUpdate;
