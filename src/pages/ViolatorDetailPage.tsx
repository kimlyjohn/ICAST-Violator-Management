import { useParams } from "react-router-dom";
import ViolationsCard from "../components/ViolationsCard";
import Header from "../components/Header";

import { Spinner } from "react-activity";
import "react-activity/dist/Spinner.css";
import { useEffect, useState } from "react";
import FilterButton from "../components/FilterButton";
import useCaughtViolator from "../hooks/useCaughtViolator";
import useDeleteViolation from "../hooks/useDeleteViolations.ts";

const ViolatorDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const {
    caughtViolator,
    violations: ViolationsList,
    loading: loadingViolator,
  } = useCaughtViolator(id!);
  const [filteredViolations, setFilteredViolations] = useState(ViolationsList);
  const [selectedViolationId, setSelectedViolationId] = useState<string | null>(
    null
  );

  const {
    removeViolation,
    loading: deleteLoading,
    error: deleteError,
  } = useDeleteViolation();

  const handleOpenOptions = (id: string) => {
    setSelectedViolationId(selectedViolationId === id ? null : id);
  };

  const handleCloseOptions = () => {
    setSelectedViolationId(null);
  };

  const handleDelete = async () => {
    if (!selectedViolationId) return;

    handleCloseOptions(); // Close the options menu

    // Confirm deletion
    if (window.confirm("Are you sure you want to delete this violation?")) {
      try {
        await removeViolation(id!, selectedViolationId); // Pass violator ID and violation ID

        // Update UI after deletion
        const updatedViolations = filteredViolations.filter(
          (violation) => violation.id !== selectedViolationId
        );
        setFilteredViolations(updatedViolations);

        alert("Violation deleted successfully.");
      } catch (err) {
        console.error("Error deleting violation:", err);
      }
    }
  };

  useEffect(() => {
    setFilteredViolations(ViolationsList);
  }, [ViolationsList]);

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

  if (loadingViolator) {
    return (
      <>
        <Header />
        <div className="flex text-lg h-screen w-screen items-center justify-center font-semibold p-12">
          <Spinner size={50} color="#3A2D28" />
        </div>
      </>
    );
  }

  const handleEdit = () => {
    alert("Edit functionality not implemented yet!");
  };

  return (
    <div className="bg-color6 min-h-screen">
      <Header />
      <div className="flex flex-col p-5">
        {deleteLoading && (
          <div className="flex justify-center items-center mb-4">
            <Spinner size={25} color="#FF0000" /> {/* Loading indicator */}
          </div>
        )}
        {deleteError && (
          <div className="text-red-500 text-center mb-4">
            Failed to delete violation: {deleteError.message}
          </div>
        )}
        <div className="my-5 bg-color3 p-10 space-y-3 rounded-3xl border-2 border-color1">
          <p className="lg:text-2xl md:text-xl text-lg font-bold">
            Name :{" "}
            {caughtViolator!.first_name + " " + caughtViolator!.last_name}
          </p>
          <p className="lg:text-lg md:text-base text-sm">
            Address : {caughtViolator!.address}
          </p>
          <p className="lg:text-lg md:text-base text-sm">
            Age : {getAge(caughtViolator!.date_of_birth)}
          </p>
          <p className="lg:text-lg md:text-base text-sm">
            Sex : {caughtViolator!.sex}
          </p>
          <p className="lg:text-lg md:text-base text-sm">
            Civil Status : {caughtViolator!.civil_status}
          </p>
          <p className="lg:text-lg md:text-base text-sm">
            Institution : {caughtViolator!.institution}
          </p>
        </div>
        <div className="flex flex-row-reverse mb-2">
          <FilterButton
            entries={ViolationsList}
            setEntries={setFilteredViolations}
          />
        </div>
        <div className="flex flex-col items-center">
          <div className="flex justify-between items-center border-2 mb-3 border-black bg-color3 p-3 rounded-t-lg shadow-md w-full lg:text-base md:text-sm sm:text-xs text-xxs space-x-2">
            <div className="flex-1 text-center">
              <span className="font-bold">Violation Date</span>
            </div>
            <div className="flex-1 text-center">
              <span className="font-bold">Place of Violation</span>
            </div>
            <div className="flex-1 text-center">
              <span className="font-bold">Violator Type</span>
            </div>
            <div className="flex-1 text-center">
              <span className="font-bold">Apprehender Name</span>
            </div>
            <div className="flex-1 text-center">
              <span className="font-bold">Apprehender Type</span>
            </div>
            <div className="flex-1 text-center">
              <span className="font-bold">OR No.</span>
            </div>
            <div className="flex-1 text-center">
              <span className="font-bold">Status</span>
            </div>
          </div>
          {filteredViolations?.map((violation) => (
            <div
              key={violation.id}
              className="relative w-full flex justify-center"
            >
              <ViolationsCard
                key={violation.id}
                id={violation.id}
                violation_date={violation.violation_date}
                violation_place={violation.violation_place}
                violator_type={violation.violator_type}
                apprehender_name={violation.apprehender_name}
                apprehender_type={violation.apprehender_type}
                OR_number={violation.OR_number}
                paid={violation.paid}
                isOptionsVisible={selectedViolationId === violation.id}
                onOptionsClick={() => handleOpenOptions(violation.id)}
                onDelete={handleDelete} // Connect delete handler
                onEdit={handleEdit}
              />
            </div>
          ))}
        </div>
        <div className="mb-16"></div>
      </div>
    </div>
  );
};

export default ViolatorDetailPage;
