import { Outlet } from "react-router-dom";
import Header from "./components/header/Header";

const Layout = () => {
  return (
    <header>
      <Header />
      <Outlet />
    </header>
  );
};

export default Layout;
