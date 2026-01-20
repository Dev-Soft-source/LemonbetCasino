import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { PATHS } from "./features/navigation/paths";
import "./App.css";
import LogoutModal from "./components/modal/LogoutModal";
import { Layout } from "./components/Layout";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route
          path={PATHS.home}
          element={
            <HomePage />
          }
        />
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
