import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { EllipsisVertical, Pencil, Trash2 } from "lucide-react";

interface OptionsButtonProps {
  onDeleteButtonCLick: () => void;
  onEditButtonClick: () => void;
}

const OptionsButton: React.FC<OptionsButtonProps> = ({
  onDeleteButtonCLick,
  onEditButtonClick,
}) => {
  return (
    <div className="relative flex text-left lg:text-base md:text-sm text-xs">
      <DropdownMenu>
        <DropdownMenuTrigger className="p-2 m-[-8px]">
          <EllipsisVertical size={20} />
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
            onClick={onDeleteButtonCLick}
            className="flex items-center gap-2"
          >
            <Trash2 size={12} />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
export default OptionsButton;
