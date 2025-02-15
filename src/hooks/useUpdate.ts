import { useState } from "react"
import type { Violation, CaughtViolator, Violator } from "@/types/violator.types"
import insertUnsyncedTable from "@/utils/insertUnsyncedTable"
import db from "@/utils/localDB"

const useUpdate = (type: "CaughtViolators" | "Violations") => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const updateData = async (data: Violation | CaughtViolator | Violator) => {
    setLoading(true)
    setError(null)
    try {
      const { id, ...updatedFields } = data

      if (!id) {
        throw new Error("Record must have an 'id' to update.")
      }

      // Add to the sync queue
      await insertUnsyncedTable(type, "update", data)

      let updateCount: number

      switch (type) {
        case "CaughtViolators":
          updateCount = await db.CaughtViolators.update(id, updatedFields)
          break
        case "Violations":
          updateCount = await db.Violations.update(id, updatedFields)
          break
        default:
          throw new Error("Invalid table type provided.")
      }

      if (!updateCount) {
        throw new Error("Update failed. No matching record found.")
      }

      return true // Indicate successful update
    } catch (err) {
      setError(err instanceof Error ? err : new Error("An unknown error occurred"))
      return false // Indicate failed update
    } finally {
      setLoading(false)
    }
  }

  return { updateData, loading, error }
}

export default useUpdate

