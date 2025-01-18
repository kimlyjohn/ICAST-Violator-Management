import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import LogoutDialog from "./LogoutDialog";
import { UserIcon } from "lucide-react";

function BurgerMenuDropdown() {
  return (
    <DropdownMenu>
        <DropdownMenuTrigger>
          <button className="flex items-center">
            <img
              src="../assets/burger-menu.png"
              alt="Button Icon"
              className="w-10 h-10 bg-color1 rounded-md"
            />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="mr-2 gap-2">
          <DropdownMenuItem className="flex items-center gap-2">
            <UserIcon /> Account
          </DropdownMenuItem>
          <LogoutDialog />
        </DropdownMenuContent>
      </DropdownMenu>
  )
}

export default BurgerMenuDropdown