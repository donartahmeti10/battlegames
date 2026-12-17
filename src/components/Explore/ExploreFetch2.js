import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchBlock = () => {
  const [blockData, setBlockData] = useState([]);
  const language = useSelector((state) => state.language.language);

  const getApiLinkForLanguage = (language) => {
    switch (language) {
      case "en-GB":
        return `/API/Blockchain.json`;
      case "sq-AL":
        return `/API/Blockchain-AL.json`;
      case "de-DE":
        return `/API/Blockchain-DE.json`;
      default:
        return `/API/Blockchain.json`;
    }
  };

  useEffect(() => {
    const getBlockData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setBlockData(response.data);
      } catch (error) {
        console.error("Error fetching blockchain data:", error);
      }
    };

    getBlockData();
  }, [language]);

  return blockData;
};

export default useFetchBlock;
