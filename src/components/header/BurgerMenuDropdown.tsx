import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import LogoutDialog from "./LogoutDialog";
import { UserIcon, Menu } from "lucide-react";

function BurgerMenuDropdown() {
  return (
    <DropdownMenu>
        <DropdownMenuTrigger>
          <button className="flex items-center text-white p-2 rounded hover:bg-muted/10">
            <Menu size={20} />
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