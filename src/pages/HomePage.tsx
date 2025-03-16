import { useEffect, useState } from "react";
import useCaughtViolators from "../hooks/useCaughtViolators";
import Toolbar from "@/components/home/Toolbar";
import ViolatorsTable from "@/components/home/ViolatorsTable";
import ResultsFooter from "@/components/home/ResultsFooter";
import "react-activity/dist/Spinner.css";
import { CaughtViolator } from "@/types/violator.types";
import { useCaughtViolatorsStore } from "@/stores/caughtViolatorsStore";

const HomePage = () => {
  const { loading } = useCaughtViolators();
  const [searchQuery, setSearchQuery] = useState("");
  
  const caughtViolators = useCaughtViolatorsStore(state => state.caughtViolators);
  const setCaughtViolators = useCaughtViolatorsStore(state => state.setCaughtViolators);

  // State for filtered violators
  const [violators, setViolators] = useState<CaughtViolator[]>([]);

  // Sorting states
  const [isNameAsc, setIsNameAsc] = useState(true);
  const [isDateAsc, setIsDateAsc] = useState(true);

  // Sort by name
  const toggleSortByName = () => {
    const sortedEntries = [...violators].sort((a, b) =>
      isNameAsc
        ? a.first_name.localeCompare(b.first_name)
        : b.first_name.localeCompare(a.first_name)
    );
    setViolators(sortedEntries);
    setIsNameAsc(!isNameAsc); // Toggle state
  };

  // Sort by date
  const sortByDate = (entries: CaughtViolator[], ascending = false) => {
    return [...entries].sort((a, b) => {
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

      return ascending
        ? latestDateA.getTime() - latestDateB.getTime()
        : latestDateB.getTime() - latestDateA.getTime();
    });
  };

  // Update filtered violators dynamically based on searchQuery and caughtViolators
  useEffect(() => {
    if (caughtViolators) {
      const filtered = caughtViolators.filter(
        (violator) =>
          violator.first_name
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          violator.last_name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      // Apply initial sort by date
      const sortedByDate = sortByDate(filtered, false); // Descending order (newest first)
      setViolators(sortedByDate);
    }
  }, [caughtViolators, searchQuery]);

  // Handle sort toggle for date
  const toggleSortByDate = () => {
    const sortedEntries = sortByDate(violators, isDateAsc);
    setViolators(sortedEntries);
    setIsDateAsc(!isDateAsc); // Toggle state
  };

  if (loading) return;

  return (
    <div className="min-h-[calc(100vh-3rem)] bg-background flex flex-col">
      <main className="flex-1 container mx-auto py-4 flex justify-center items-center">
        <div className="bg-card rounded-lg shadow-sm border border-color2 w-[90%] h-full">
          <Toolbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            isDateAsc={isDateAsc}
            isNameAsc={isNameAsc}
            toggleName={toggleSortByName}
            toggleDate={toggleSortByDate}
          />
          <ViolatorsTable
            setViolators={setCaughtViolators}
            caughtViolators={violators}
          />
          <ResultsFooter count={violators.length} />
        </div>
      </main>
    </div>
  );
};

export default HomePage;
