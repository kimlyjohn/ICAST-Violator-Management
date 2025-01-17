import SortButton from "../components/SortButton";
import ViolatorCard from "../components/ViolatorCard";
import EncodeButton from "../components/EncodeButton";
import SearchBar from "../components/SearchBar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Spinner } from "react-activity";
import "react-activity/dist/Spinner.css";
import { useEffect, useState, useRef, useContext } from "react";

import useCaughtViolators from "../hooks/useCaughtViolators";
import { CaughtViolator } from "../types/violator.types";
import RoleContext from "../context/RoleProvider";
import { RoleContextType } from "../types/auth.types";

const HomePage = () => {
  const { role }: RoleContextType = useContext(RoleContext);
  const { caughtViolators, loading } = useCaughtViolators();
  const [filteredUsers, setFilteredUsers] = useState(caughtViolators);
  const [selectedViolatorId, setSelectedViolatorId] = useState<string | null>(
    null
  );
  const violatorRefs = useRef(new Map<string, HTMLDivElement | null>());

  console.log(role);

  useEffect(() => {
    setFilteredUsers(caughtViolators);
  }, [caughtViolators]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const isClickedOutside = !Array.from(violatorRefs.current.values()).some(
        (ref) => ref?.contains(event.target as Node)
      );
      if (isClickedOutside) {
        handleCloseOptions();
      }
    };

    if (selectedViolatorId) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [selectedViolatorId]);

  const getAge = (dateString: string) => {
    const today = new Date();
    const birthDate = new Date(dateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // const handleOpenOptions = (id: string) => {
  //   setSelectedViolatorId(selectedViolatorId === id ? null : id);
  // };

  const handleCloseOptions = () => {
    setSelectedViolatorId(null);
  };

  const handleDelete = () => {
    handleCloseOptions();
    // Delete logic here
  };

  const handleEdit = () => {
    handleCloseOptions();
    // Edit logic here
  };

  const getLatestViolationDate = (violator: CaughtViolator) => {
    return new Date(
      Math.max(
        ...violator.Violations.map((violation) =>
          new Date(violation.violation_date).getTime()
        )
      )
    )
      .toISOString()
      .split("T")[0];
  };

  return (
    <div className="min-h-[calc(100vh-3rem)] bg-color6">
      <div className="sticky top-12 z-10 bg-color6 px-4 md:px-32 lg:px-32 xl:px-32 flex flex-row w-full items-center justify-between justify-self-center py-4 space-x-2">
        <EncodeButton role={role} />
        <SearchBar
          entries={caughtViolators}
          setFilteredEntries={setFilteredUsers}
        />
        <SortButton entries={filteredUsers!} setEntries={setFilteredUsers} />
      </div>
      <div className="sticky top-[135px] z-10 flex flex-col items-center bg-color6 px-4 md:px-32 lg:px-32 xl:px-32">
        <div className="flex justify-between items-center border-2 mb-2 border-black bg-color3 p-2 rounded-t-lg shadow-md w-full lg:text-base md:text-sm text-xs">
          <div className="flex-1 text-center">
            <span className="font-bold">Name</span>
          </div>
          <div className="flex-1 text-center">
            <span className="font-bold">Age</span>
          </div>
          <div className="flex-1 text-center">
            <span className="font-bold">Sex</span>
          </div>
          <div className="flex-1 text-center">
            <span className="font-bold">Latest Violation Date</span>
          </div>
          <div className="flex-1 text-center">
            <span className="font-bold">Violation Count</span>
          </div>
        </div>
      </div>

      <ScrollArea className="w-full h-[calc(100vh-13rem)] px-4 md:px-32 lg:px-32 xl:px-32 flex">
        {filteredUsers?.map((caughtViolator) => (
          <div
            key={caughtViolator.id}
            className="relative w-full flex justify-center"
          >
            <ViolatorCard
              id={caughtViolator.id}
              name={`${caughtViolator.first_name} ${caughtViolator.last_name}`}
              age={getAge(caughtViolator.date_of_birth)}
              sex={caughtViolator.sex}
              latestViolationDate={getLatestViolationDate(caughtViolator)}
              violationCount={caughtViolator.Violations.length}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          </div>
        ))}
        {loading && (
          <div className="flex text-lg justify-self-center self-center font-semibold p-16">
            <Spinner size={50} color="#3A2D28" />
          </div>
        )}
      </ScrollArea>
    </div>
  );
};

export default HomePage;
