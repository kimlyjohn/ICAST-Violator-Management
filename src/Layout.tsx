import { Outlet } from "react-router-dom";
import Header from "./components/header/Header";
import { Toaster } from "react-hot-toast";

const Layout = () => {
  return (
    <header>
      <Toaster />
      <Header />
      <Outlet />
    </header>
  );
};

export default Layout;
