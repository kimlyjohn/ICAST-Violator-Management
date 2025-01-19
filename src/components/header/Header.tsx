import BurgerMenuDropdown from "./BurgerMenuDropdown";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-7 flex items-center justify-between z-10 bg-color1 py-2 px-1 h-12 shadow-md shadow-[8px 8px rgba(0, 0, 0, 0.25)]">
      <div className="flex items-center">
        <div className="flex items-center gap-2 text-white">
          <ArrowLeft
            onClick={() => navigate(-1)}
            className="w-7 h-7 p-1 hover:bg-muted/10 rounded-full"
          />
          <ArrowRight
            onClick={() => navigate(1)}
            className="w-7 h-7 p-1 hover:bg-muted/10 rounded-full"
          />
        </div>
        <img src="Logo.png" alt="Logo" className="mx-3 w-7 h-7" />
        <h1 className="lg:text-lg md:text-lg text-xs font-bold text-center text-white">
          ILOILO CITY ANTI-SMOKING TASK FORCE
        </h1>
      </div>
      <BurgerMenuDropdown />
    </header>
  );
};

export default Header;
