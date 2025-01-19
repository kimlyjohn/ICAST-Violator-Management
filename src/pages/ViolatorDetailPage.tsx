import { useParams } from "react-router-dom";
import { useState } from "react";
import { Spinner } from "react-activity";
import "react-activity/dist/Spinner.css";

import useCaughtViolator from "../hooks/useCaughtViolator";

import ViolationHistory from "@/components/violationDetails/ViolationHistory";
import ProfileCard from "@/components/violationDetails/ProfileCard";
import ViolationStats from "@/components/violationDetails/ViolationStats";

const ViolatorDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { caughtViolator, violations, loading } = useCaughtViolator(id!);
  const [filteredViolations, setFilteredViolations] = useState(violations);

  console.log("Violations: ", filteredViolations);

  if (loading) {
    return (
      <div className="flex text-lg h-screen w-screen items-center justify-center font-semibold p-12">
        <Spinner size={50} color="#3A2D28" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-3rem)] bg-gray-50">
      <main className="container mx-auto px-4 py-6 pt-12 space-y-6">

        <div className="grid gap-6 md:grid-cols-3">
          <ProfileCard caughtViolator={caughtViolator} />
          <ViolationStats violations={violations} />
        </div>

        <ViolationHistory
          violations={violations}
          filteredViolations={filteredViolations}
          setFilteredViolations={setFilteredViolations}
        />
      </main>
    </div>
  );
};

export default ViolatorDetailPage;
