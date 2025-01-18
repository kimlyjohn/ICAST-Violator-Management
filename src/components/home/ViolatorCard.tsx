import { useNavigate } from "react-router-dom";
import OptionsButton from "../OptionsButton";
import { RoleContextType } from "../../types/auth.types";
import { useContext } from "react";
import RoleContext from "../../context/RoleProvider";

interface ViolatorProps {
  id: string;
  name: string;
  age: number;
  sex: string;
  latestViolationDate: string;
  violationCount: number;
  onDelete: () => void;
  onEdit: () => void;
}

const ViolatorCard = ({
  id,
  name,
  age,
  sex,
  latestViolationDate,
  violationCount,
  onDelete,
  onEdit,
}: ViolatorProps) => {
  const navigate = useNavigate();
  const { role }: RoleContextType = useContext(RoleContext);

  const handleCardClick = () => {
    navigate(`/detail/${id}`);
  };

  return (
    <div
      className="flex justify-between items-center active:bg-[#a7a09b] bg-color5 border transition-all hover:bg-[#c2bbb5] border-color2 p-4 rounded-lg shadow-md cursor-pointer my-1 w-full lg:text-base md:text-sm sm:text-xs text-xxs relative group"
      onClick={handleCardClick}
    >
      <div className="flex-1 text-start ml-4">
        <span className="font-medium">{name}</span>
      </div>
      <div className="flex-1 text-center">
        <span className="font-medium">{age}</span>
      </div>
      <div className="flex-1 text-center">
        <span className="font-medium">{sex}</span>
      </div>
      <div className="flex-1 text-center">
        <span className="font-medium">{latestViolationDate}</span>
      </div>
      <div className="flex-1 text-center">
        <span className="font-medium">{violationCount}</span>
      </div>
      {role === "Encoder" && (
        <div className="absolute right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <OptionsButton
            onEditButtonClick={onEdit}
            onDeleteButtonCLick={onDelete}
          />
        </div>
      )}
    </div>
  );
};

export default ViolatorCard;
