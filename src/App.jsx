import React, {useState, useRef, useEffect, useContext} from "react";
import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import SportPage from "./pages/SportPage";
import CasinoPage from "./pages/CasinoPage";
import LiveCasinoPage from "./pages/LiveCasinoPage";
import CrashPage from "./pages/CrashPage";
import { AppContext } from "./AppContext";
import { callApi } from "./utils/Utils";
import { PATHS } from "./features/navigation/paths";
import "./App.css";
import LogoutModal from "./components/modal/LogoutModal";
import { Layout } from "./components/Layout";

function App() {
  const { contextData } = useContext(AppContext);
  const [categories, setCategories] = useState([]);
  const [resultTopGames, setResultTopGames] = useState(null);
  const calledRef = useRef(false);
  const [address, setAddress] = useState({
    support_whatsapp: "",
    support_telegram: "",
    support_email: "",
  });

  const getPage = (page) => {
    callApi( contextData, "GET", "/get-page?page=" + page, callbackGetPage, null );
  };

  const getCategories = () => {
    callApi(contextData, "GET", "/get-status", callbackGetCategories, null);
  };

  const callbackGetCategories = (result) => {
    if (result.status === 500 || result.status === 422) {
      setMessageCustomAlert(["error", result.message]);
    } else {
      setResultTopGames(result);
      const fetch_address = {
        support_whatsapp: result.support_whatsapp,
        support_telegram: result.support_telegram,
        support_email: result.support_email,
      };
      setAddress(fetch_address);
    }
  };

  const callbackGetPage = (result) => {
    if (result.status === 500 || result.status === 422) {
      setMessageCustomAlert(["error", result.message]);
    } else {
      setCategories(result.data.categories);
    }
  };

  useEffect(() => {
    if (calledRef.current) return;
    calledRef.current = true;
    getCategories();
    getPage("home");
  }, []);

  return (
    <div className="App">
      <Routes>
        <Route path={PATHS.home} element={<HomePage categories={categories} address={address} resultTopGames={resultTopGames} />} />
        <Route path={PATHS.sport} element={<SportPage /> }/>
        <Route path={PATHS.casino} element={<CasinoPage />}/>
        <Route path={PATHS.liveCasino} element={<LiveCasinoPage />}/>
        <Route path={PATHS.crash} element={<CrashPage />}/>
        <Route
          path="/logout"
          element={
            <Layout>
              <LogoutModal />
            </Layout>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
