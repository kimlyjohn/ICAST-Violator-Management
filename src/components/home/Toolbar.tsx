import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import EncodeButton from "./EncodeButton";
import SortButton from "./SortButton";

interface ToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isNameAsc: boolean;
  isDateAsc: boolean;
  toggleName: () => void;
  toggleDate: () => void;
}

const Toolbar = ({
  searchQuery,
  onSearchChange,
  toggleDate,
  toggleName,
  isNameAsc,
  isDateAsc,
}: ToolbarProps) => {
  return (
    <div className="p-4 border-b rounded-t-lg flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-color5">
      <div className="flex-1 relative w-full sm:max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          type="search"
          placeholder="Search violators..."
          className="pl-10 bg-background border-input"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="flex gap-2 w-full sm:w-auto">
        <SortButton
          isDateAsc={isDateAsc}
          isNameAsc={isNameAsc}
          toggleSortByDate={toggleDate}
          toggleSortByName={toggleName}
        />
        <EncodeButton />
      </div>
    </div>
  );
};

export default Toolbar;
