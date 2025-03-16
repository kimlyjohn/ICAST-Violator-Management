import { useParams } from "react-router-dom";
import { useState } from "react";
import { Spinner } from "react-activity";
import "react-activity/dist/Spinner.css";
import { ScrollArea } from "@/components/ui/scroll-area";

import useCaughtViolator from "../hooks/useCaughtViolator";

import ViolationHistory from "@/components/violationDetails/ViolationHistory";
import ProfileCard from "@/components/violationDetails/ProfileCard";
import ViolationStats from "@/components/violationDetails/ViolationStats";

import { useCaughtViolatorStore } from "@/stores/caughtViolatorStore";
import { useViolationsStore } from "@/stores/violationsStore";

const ViolatorDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { loading } = useCaughtViolator(id!);

  const caughtViolator = useCaughtViolatorStore(state => state.caughtViolator);
  const violations = useViolationsStore(state => state.violations);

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
    <ScrollArea className="h-[calc(100vh-3rem)] w-full">
      <div className="min-h-[calc(100vh-3rem)] bg-gray-50">
        <main className="container mx-auto px-4 py-6 space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <ProfileCard
              violations={filteredViolations}
              caughtViolator={caughtViolator!}
            />
            <ViolationStats violations={filteredViolations} />
          </div>

          <ViolationHistory
            violations={violations}
            filteredViolations={filteredViolations}
            setFilteredViolations={setFilteredViolations}
          />
        </main>
      </div>
    </ScrollArea>
  );
};

export default ViolatorDetailPage;
