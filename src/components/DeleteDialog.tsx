import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Trash2 } from "lucide-react";

interface DeleteDialogProps {
  onDelete: () => void;
  type?: "CaughtViolators" | "Violations";
}

const DeleteDialog = ({ onDelete, type = "CaughtViolators" }: DeleteDialogProps) => {
  const description =
    type === "Violations"
      ? "This action will permanently remove the violator and all associated violations from the database. This cannot be undone."
      : "This action will permanently remove the violation from the database. This cannot be undone.";

  const title =
    type === "CaughtViolators"
      ? "Are you sure you want to delete this violator?"
      : "Are you sure you want to delete this violation record?";

  return (
    <AlertDialog>
      <AlertDialogTrigger className="text-sm w-full flex items-center gap-2 hover:bg-muted">
        <Trash2 size={12} />
        Delete
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onDelete}
            className="bg-red-500 hover:bg-red-400 text-white"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteDialog;
