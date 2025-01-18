import { Route, Routes, Navigate, HashRouter } from "react-router-dom";
import { StrictMode } from "react";

import ViolatorDetailPage from "./pages/ViolatorDetailPage";
import HomePage from "./pages/HomePage";
// import LoginPage from "./pages/LoginPage";
import FormInputPage from "./pages/FormInputPage";
import Loading from "./components/Loading";
import Layout from "./Layout";

import useInitializeDB from "./hooks/useInitializeDB";
import RoleContext from "./context/RoleProvider";
import { RoleContextType } from "./types/auth.types";
import { useContext } from "react";
// import useAuth from "./hooks/useAuth";

import WindowHeader from "./components/WindowHeader";

const App = () => {
  const { loading: loadingDB, error: errorDB } = useInitializeDB();
  // const { isAuthenticated, loading: authLoading, error: errorAuth } = useAuth();
  const { role }: RoleContextType = useContext(RoleContext);

  if (loadingDB) {
    return <Loading message="Initializing..." />;
  }

  if (errorDB && role !== "Encoder") {
    return (
      <div className="flex flex-col h-screen w-screen items-center justify-center bg-color6">
        {errorDB}
      </div>
    );
  }

  return (
    <StrictMode>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          {/* <Route path="/login" element={<LoginPage />} /> */}
          <Route element={<Layout />}>
            <Route path="/formInput" element={<FormInputPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="detail/:id" element={<ViolatorDetailPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </StrictMode>
  );
};

export default App;
