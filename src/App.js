import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.scss";
import ScrollToTop from "./ScrollToTop";
// import Home from "./pages/Home/Home";
import { IntlProvider } from "react-intl";
import { translate } from "./translation/translate";
import { useSelector } from "react-redux";
import Aos from "aos";
import "aos/dist/aos.css";
import Loading from "./components/Loading/Loading";

const Home = lazy(() => import('./pages/Home/Home'))


function App() {
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    Aos.init({
      duration: 1250,
      once: true,
    });
  }, []);


  return (
    <Router>
      <Suspense fallback={<Loading />}>
      <IntlProvider
      locale={language}
      formats={{ translate: "translate" }}
      messages={translate[language]}>


        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />}></Route>
        </Routes>
      </IntlProvider>
      </Suspense>
    </Router>
  );
}

export default App;
