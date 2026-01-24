import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import SportPage from "./pages/SportPage";
import CasinoPage from "./pages/CasinoPage";
import LiveCasinoPage from "./pages/LiveCasinoPage";
import CrashPage from "./pages/CrashPage";
import { PATHS } from "./features/navigation/paths";
import "./App.css";
import LogoutModal from "./components/modal/LogoutModal";
import { Layout } from "./components/Layout";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path={PATHS.home} element={<HomePage />} />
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
