import { useContext } from "react";
import { RoleContextType } from "../types/auth.types";
import { Violation } from "../types/violator.types";
import OptionsButton from "./OptionsButton";
import RoleContext from "../context/RoleProvider";

const ViolationsCard = ({
  OR_number,
  apprehender_name,
  apprehender_type,
  paid,
  violation_date,
  violation_place,
  violator_type,
  onDelete,
  onEdit,
}: Partial<Violation> & {
  isOptionsVisible: boolean;
  onOptionsClick: () => void;
  onDelete: () => void;
  onEdit: () => void;
}) => {
  const { role }: RoleContextType = useContext(RoleContext);

  return (
    <div className="flex justify-between items-center w-full bg-color5 border border-black px-3 py-4 rounded-lg shadow-md cursor-pointer my-1 lg:text-base md:text-sm sm:text-xs text-xxs relative group">
      <div className="flex-1 text-center">
        <span className="font-normal">{violation_date}</span>
      </div>
      <div className="flex-1 text-center">
        <span className="font-normal">{violation_place}</span>
      </div>
      <div className="flex-1 text-center">
        <span className="font-normal">{violator_type}</span>
      </div>
      <div className="flex-1 text-center">
        <span className="font-normal">{apprehender_name}</span>
      </div>
      <div className="flex-1 text-center">
        <span className="font-normal">{apprehender_type}</span>
      </div>
      <div className="flex-1 text-center">
        <span className="font-normal">{OR_number}</span>
      </div>
      <div className="flex-1 text-center">
        <span className="font-normal">{paid ? "Paid" : "Unpaid"}</span>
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

export default ViolationsCard;
