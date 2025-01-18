import { Outlet } from "react-router-dom";
import Header from "./components/header/Header";
import WindowHeader from "./components/WindowHeader";

const Layout = () => {
  return (
    <header>
      <WindowHeader />
      <Header />
      <Outlet />
    </header>
  );
};

export default Layout;
