import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchTour = () => {
  const [tourData, setTourData] = useState([]);
  const language = useSelector((state) => state.language.language);

  const getApiLinkForLanguage = (language) => {
    switch (language) {
      case "en-GB":
        return `/API/Tournaments.json`;
      case "sq-AL":
        return `/API/Tournaments-AL.json`;
      case "de-DE":
        return `/API/Tournaments-DE.json`;
      default:
        return `/API/Tournaments.json`;
    }
  };

  useEffect(() => {
    const getChosenData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setTourData(response.data);
      } catch (error) {
        console.error("Error fetching tour data:", error);
      }
    };

    getChosenData();
  }, [language]);

  return tourData;
};

export default useFetchTour;
