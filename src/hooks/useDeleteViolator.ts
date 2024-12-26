import { useState } from "react";
import { Violator, Violation } from "../types/violator.types";
import db from "../utils/localDB";
import pushToSupabase from "../utils/PushToSupabase";
import insertUnsyncedTable from "../utils/insertUnsyncedTable";

const useDeleteViolator = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const deleteData = async (violatorId: string) => {
    setLoading(true);
    setError(null);

    try {
      console.log(`Starting deletion for violator ID: ${violatorId}`);

      // Fetch and cascade delete violations
      const violations = await db.Violations.where({
        violator_id: violatorId,
      }).toArray();
      if (violations.length > 0) {
        await db.Violations.where({ violator_id: violatorId }).delete();
        for (const violation of violations) {
          await insertUnsyncedTable("Violations", "delete", violation);
        }
        console.log(
          `Deleted ${violations.length} violations for violator ID: ${violatorId}`
        );
      }

      // Delete violator from local DB
      await db.CaughtViolators.delete(violatorId);
      console.log(`Deleted violator with ID ${violatorId}`);
      await insertUnsyncedTable("CaughtViolators", "delete", {
        id: violatorId,
      });

      // Sync changes with Supabase
      await pushToSupabase();
      console.log("Data synced with Supabase successfully.");
    } catch (err) {
      console.error("Error during deletion process:", err);
      setError(
        err instanceof Error ? err : new Error("Unknown error occurred")
      );
    } finally {
      setLoading(false);
      console.log("Deletion process completed.");
    }
  };

  return { deleteData, loading, error };
};

export default useDeleteViolator;
