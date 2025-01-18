import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import {
  ArrowDownAZ,
  ArrowDownZA,
  CalendarArrowDown,
  CalendarArrowUp,
  ArrowUpDown,
} from "lucide-react";

interface SortButtonProps {
  toggleSortByName: () => void;
  toggleSortByDate: () => void;
  isNameAsc: boolean;
  isDateAsc: boolean;
}

const SortButton = ({ toggleSortByName, toggleSortByDate, isNameAsc, isDateAsc }: SortButtonProps) => {

  return (
    <div className="relative inline-block text-left lg:text-base md:text-sm text-xs">
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button className="bg-white hover:bg-muted active:bg-muted text-black">
            Sort <ArrowUpDown size={15} />
          </Button>
        </DropdownMenuTrigger> 
        <DropdownMenuContent className="mr-2 gap-2">
          <DropdownMenuItem
            onClick={toggleSortByName}
            className="flex items-center gap-2"
          >
            {isNameAsc ? <ArrowDownAZ /> : <ArrowDownZA />}
            {isNameAsc ? "Sort by name (A-Z)" : "Sort by name (Z-A)"}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={toggleSortByDate}
            className="flex items-center gap-2"
          >
            {isDateAsc ? <CalendarArrowDown /> : <CalendarArrowUp />}
            {isDateAsc ? "Sort by date (Oldest)" : "Sort by date (Newest)"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default SortButton;
