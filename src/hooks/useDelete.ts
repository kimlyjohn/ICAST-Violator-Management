// useDelete.tsx
import insertUnsyncedTable from "@/utils/insertUnsyncedTable";
import db from "@/utils/localDB";
import { useState } from "react";
import type { Violator, Violation, CaughtViolator } from "@/types/violator.types";

const useDelete = (type: "CaughtViolators" | "Violations") => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown | null>(null);

  const deleteData = async (data: Violation | Violator | CaughtViolator) => {
    setLoading(true);
    try {
      // First add to sync queue
      await insertUnsyncedTable(type, "delete", data);
      
      // Then delete locally
      await db[type].delete(data.id);
    } catch (error) {
      setError(error);
      // Consider adding retry logic here
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, deleteData };
};

export default useDelete;