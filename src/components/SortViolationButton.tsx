import React, { useState } from "react";
import { Violation } from "../types/violator.types";

interface SortViolationProps {
  entries: Violation[];
  setEntries: React.Dispatch<React.SetStateAction<Violation[]>>;
}

const SortViolationButton = ({ entries, setEntries }: SortViolationProps) => {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isNameAscending, setIsNameAscending] = useState(false);
  const [isDateAscending, setIsDateAscending] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const sortByApprehendorName = () => {
    const multiplier = isNameAscending ? -1 : 1;
    const sortedEntries = [...entries].sort(
      (a, b) =>
        multiplier * a.apprehender_name.localeCompare(b.apprehender_name)
    );
    setEntries(sortedEntries);
    setDropdownOpen(false);
    setIsNameAscending((prev) => !prev);
  };

  // const sortByDate = () => {
  //   const sortedEntries = [...entries].sort((a, b) => {
  //     const dateA = new Date(a.Violations.reverse()[0].violation_date);
  //     const dateB = new Date(b.Violations.reverse()[0].violation_date);
  //     return dateB.getTime() - dateA.getTime();
  //   });
  //   setEntries(sortedEntries);
  //   setDropdownOpen(false);
  // };

  const sortByDate = () => {
    const sortedEntries = [...entries].sort((a, b) => {
      const latestDateA = new Date(a.violation_date);
      const latestDateB = new Date(b.violation_date);
      return isDateAscending
        ? latestDateB.getTime() - latestDateA.getTime()
        : latestDateA.getTime() - latestDateB.getTime();
    });

    setEntries(sortedEntries);
    setDropdownOpen(false);
    setIsDateAscending((prev) => !prev);
  };

  return (
    <div className="relative inline-block text-left lg:text-base md:text-sm text-xs">
      <button
        onClick={toggleDropdown}
        className="bg-color1 hover:bg-color2 active:bg-color1 border-gray-300 transition-all rounded-lg py-2 px-4 shadow-md shadow-gray-500 flex items-center text-white w-22 h-11">
        Sort <span className="pl-2">▼</span>
      </button>

      {isDropdownOpen && (
        <div className="absolute right-0 z-10 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
          <div
            className="py-1"
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="options-menu">
            <button
              onClick={sortByApprehendorName}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
              Apprehendor Name {isNameAscending ? "↑" : "↓"}
            </button>
            <button
              onClick={sortByDate}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
              Date {isDateAscending ? "↑" : "↓"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SortViolationButton;
