import db from "./localDB";
import supabase from "./supabase";
import { CaughtViolator, Violator, Violation } from "@/types/violator.types";

type SyncTable = "CaughtViolators" | "Violations";
type SyncAction = "add" | "update" | "delete";
type SyncPayload = Violation | Violator | CaughtViolator;

const pushToSupabase = async () => {
  if (!navigator.onLine) {
    console.log("Offline, skipping sync.");
    return;
  }

  const syncQueue = await db.SyncQueue.toArray();

  const actionHandlers = {
    add: async (tableName: SyncTable, payload: SyncPayload) => {
      const { error } = await supabase.from(tableName).insert([payload]);
      if (error) throw error;
    },

    update: async (tableName: SyncTable, payload: SyncPayload) => {
      const { error } = await supabase
        .from(tableName)
        .update(payload)
        .eq("id", payload.id);
      if (error) throw error;
    },

    delete: async (tableName: SyncTable, payload: SyncPayload) => {
      const { error } = await supabase
        .from(tableName)
        .delete()
        .eq("id", payload.id);
      if (error) throw error;
    },
  };

  for (const item of syncQueue) {
    const { table_name, action, payload, id: queueId } = item;
    console.log("Processing:", action, payload);

    try {
      const handler = actionHandlers[action as SyncAction];
      if (!handler) {
        console.error(`Invalid action: ${action}`);
        continue;
      }

      await handler(table_name, payload);
      await db.SyncQueue.delete(queueId);
      console.log("Removed synced item:", queueId);
    } catch (error) {
      console.error(`Failed to sync ${action} for ${table_name}:`, error);
    }
  }
};

export default pushToSupabase;
