import { useState } from "react";
import db from "../utils/localDB";
import pushToSupabase from "../utils/PushToSupabase";
import insertUnsyncedTable from "../utils/insertUnsyncedTable";

const useRemoveViolationFromViolator = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const removeViolation = async (violatorId: string, violationId: string) => {
    setLoading(true);
    setError(null);

    try {
      console.log(
        `Attempting to remove violation ID: ${violationId} from violator ID: ${violatorId}`
      );

      //   // Retrieve the violation from the database
      //   const violation = await db.Violations.where({
      //     id: violationId,
      //     violator_id: violatorId,
      //   }).first();
      const violation = await db.Violations.get(violationId);

      // Remove the violation from the local database
      await db.Violations.delete(violationId);
      console.log(`Removed violation ID: ${violationId} from local database.`);

      // Add the removal to the sync queue for Supabase

      // await db.Violations.delete({ ...violation, violator_id: violatorId });
      if (!violation || !violation.id) {
        throw new Error("Violation ID is undefined");
      }
      await insertUnsyncedTable("Violations", "delete", {
        ...violation,
        violator_id: violatorId,
      });
      console.log(
        `Queued violation ID: ${violationId} for deletion in Supabase.`
      );

      //   // Sync changes with Supabase
      //   const syncResult = await pushToSupabase();
      //   console.log("Successfully synced deletion with Supabase:", syncResult);
    } catch (error) {
      setError(error as Error);
    } finally {
      setLoading(false);
      pushToSupabase()
        .then(() => console.log("Remove data synced with Supabase"))
        .catch((error) => {
          console.error("pushError: ", error);
        });
      console.log("Violation removal process completed.");
    }
  };

  return { removeViolation, loading, error };
};

export default useRemoveViolationFromViolator;
