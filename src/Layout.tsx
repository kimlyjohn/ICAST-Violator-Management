import { Outlet } from "react-router-dom";
import Header from "./components/header/Header";
import WindowHeader from "./components/WindowHeader";
import { Toaster } from "react-hot-toast";

const Layout = () => {
  return (
    <header>
      <WindowHeader />
      <Toaster />
      <Header />
      <Outlet />
    </header>
  );
};

export default Layout;
