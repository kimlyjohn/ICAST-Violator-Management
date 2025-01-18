import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import RoleContext from "@/context/RoleProvider";
import { useContext } from "react";
import { RoleContextType } from "@/types/auth.types";

const EncodeButton = () => {
  const navigate = useNavigate();
  const { role }: RoleContextType = useContext(RoleContext);

  const handleEncode = () => {
    navigate("/formInput");
  };

  return (
    <Button
      onClick={handleEncode}
      variant="outline"
      className={`bg-color1 ${
        role !== "Encoder" && "hidden"
      } hover:bg-color1/80 hover:text-white text-white`}
    >
      <Plus className="h-4 w-4 mr-2" />
      New Record
    </Button>
  );
};

export default EncodeButton;
