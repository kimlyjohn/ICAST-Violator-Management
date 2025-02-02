import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Ellipsis } from "lucide-react";
import RoleContext from "@/context/RoleProvider";
import { RoleContextType } from "@/types/auth.types";
import { useContext } from "react";
import DeleteDialog from "./DeleteDialog";
import UpdateSideSheet from "./UpdateSideSheet";
import { Violation, Violator } from "@/types/violator.types";

interface OptionsButtonProps {
  onDeleteButtonCLick: () => void;
  data?: Violator | Violation;
  type?: "CaughtViolators" | "Violations";
}

const OptionsButton: React.FC<OptionsButtonProps> = ({
  onDeleteButtonCLick,
  type = "CaughtViolators",
  data,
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
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            // className="flex items-center gap-2"
          >
            <UpdateSideSheet type={type} data={data!} />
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
