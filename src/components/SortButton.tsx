import { useState } from "react";
import { CaughtViolator } from "../types/violator.types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowDownAZ,
  ArrowDownZA,
  CalendarArrowDown,
  CalendarArrowUp,
} from "lucide-react";

interface SortButtonProps {
  entries: CaughtViolator[];
  setEntries: React.Dispatch<
    React.SetStateAction<CaughtViolator[] | undefined>
  >;
}

const SortButton = ({ entries, setEntries }: SortButtonProps) => {
  const [isNameAsc, setIsNameAsc] = useState(true);
  const [isDateAsc, setIsDateAsc] = useState(true);

  const toggleSortByName = () => {
    const sortedEntries = [...entries].sort((a, b) =>
      isNameAsc
        ? a.first_name.localeCompare(b.first_name)
        : b.first_name.localeCompare(a.first_name)
    );
    setEntries(sortedEntries);
    setIsNameAsc(!isNameAsc); // Toggle state
  };

  const toggleSortByDate = () => {
    const sortedEntries = [...entries].sort((a, b) => {
      const latestDateA = new Date(
        Math.max(
          ...a.Violations.map((violation) =>
            new Date(violation.violation_date).getTime()
          )
        )
      );
      const latestDateB = new Date(
        Math.max(
          ...b.Violations.map((violation) =>
            new Date(violation.violation_date).getTime()
          )
        )
      );

      return isDateAsc
        ? latestDateA.getTime() - latestDateB.getTime()
        : latestDateB.getTime() - latestDateA.getTime();
    });

    setEntries(sortedEntries);
    setIsDateAsc(!isDateAsc); // Toggle state
  };

  return (
    <div className="relative inline-block text-left lg:text-base md:text-sm text-xs">
      <DropdownMenu>
        <DropdownMenuTrigger>
          <button className="bg-color1 hover:bg-color2 active:bg-color1 border-gray-300 transition-all rounded-lg py-2 px-4 shadow-md shadow-gray-500 flex items-center text-white w-22 h-11">
            Sort <span className="pl-2">▼</span>
          </button>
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
