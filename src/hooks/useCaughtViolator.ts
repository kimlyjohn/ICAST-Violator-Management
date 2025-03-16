import { useEffect, useState, useContext } from "react";
import db from "../utils/localDB";

import RoleContext from "../context/RoleProvider";
import type { RoleContextType } from "../types/auth.types";

import { useCaughtViolatorStore } from "../stores/caughtViolatorStore";
import { useViolationsStore } from "../stores/violationsStore";

const useCaughtViolator = (violatorId: string) => {
  const caughtViolator = useCaughtViolatorStore(state => state.caughtViolator);
  const setCaughtViolator = useCaughtViolatorStore(state => state.setCaughtViolator);

  const violations = useViolationsStore(state => state.violations);
  const setViolations = useViolationsStore(state => state.setViolations);
  const [error, setError] = useState<unknown | null>(null);
  const [loading, setLoading] = useState(true);

  const { role }: RoleContextType = useContext(RoleContext);

  useEffect(() => {
    const fetchViolator = async () => {
      try {
        const violator = await db.CaughtViolators.where("id")
          .equals(violatorId)
          .first();
        const violations = await db.Violations.where("violator_id")
          .equals(violatorId)
          .toArray();

        if (!violator) return;

        setCaughtViolator(violator);

        if (role === "Police") {
          const policeViolations = violations.filter((violation) => {
            return violation.apprehender_type === "Officer";
          });
          setViolations(policeViolations);
          console.log("settedViolations", policeViolations);
        } else {
          setViolations(violations);
          console.log("settedViolations 1: ", violations);
        }
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchViolator();
  }, [violatorId, role]);

  return { caughtViolator, violations, loading, error };
};

export default useCaughtViolator;
