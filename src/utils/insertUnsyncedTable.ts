import { Violator, Violation, CaughtViolator } from "../types/violator.types";
import db from "./localDB";

const insertUnsyncedTable = async (
  tableName: "CaughtViolators" | "Violations",
  action: "add" | "update" | "delete",
  payload: Violator | Violation | CaughtViolator
) => {
  await db.SyncQueue.add({
    table_name: tableName,
    action: action,
    payload: payload,
  });
};

export default insertUnsyncedTable;
