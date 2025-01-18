// import React from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { Button } from "../ui/button";

const EncodeButton = () => {
  const navigate = useNavigate();
  const role = "Encoder";

  const handleEncode = () => {
    navigate("/formInput");
  };

  return (
    <Button
      onClick={handleEncode}
      variant="outline"
      className={`bg-color1 ${role !== "Encoder" && "invisible"} hover:bg-color1/80 hover:text-white text-white`}
    >
      <Plus className="h-4 w-4 mr-2" />
      New Record
    </Button>
  );
};

export default EncodeButton;
