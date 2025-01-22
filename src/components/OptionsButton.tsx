import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Ellipsis, Pencil } from "lucide-react";
import RoleContext from "@/context/RoleProvider";
import { RoleContextType } from "@/types/auth.types";
import { useContext } from "react";
import DeleteDialog from "./DeleteDialog";

interface OptionsButtonProps {
  onDeleteButtonCLick: () => void;
  onEditButtonClick: () => void;
  type?: "violator" | "violation";
}

const OptionsButton: React.FC<OptionsButtonProps> = ({
  onDeleteButtonCLick,
  onEditButtonClick,
  type = "violator",
}) => {
  const { role }: RoleContextType = useContext(RoleContext);

  return (
    <div
      className={`relative flex text-left mr-2 lg:text-base md:text-sm text-xs ml-4 ${
        role !== "Encoder" && "hidden"
      } `}
    >
      <DropdownMenu>
        <DropdownMenuTrigger className="p-2 m-[-8px]">
          <Ellipsis size={20} />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="mr-2 gap-2">
          <DropdownMenuItem
            onClick={onEditButtonClick}
            className="flex items-center gap-2"
          >
            <Pencil size={12} />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <DeleteDialog type={type} onDelete={onDeleteButtonCLick} />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
export default OptionsButton;
