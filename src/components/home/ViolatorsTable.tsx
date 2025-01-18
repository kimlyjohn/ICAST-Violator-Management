import { CaughtViolator } from "@/types/violator.types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import getAge from "@/utils/getAge";
import getLatestViolationDate from "@/utils/getLatestViolationDate";
import OptionsButton from "@/components/OptionsButton";

import { useNavigate } from "react-router-dom";

interface ViolatorsTableProps {
  violators: CaughtViolator[];
}

const ViolatorsTable = ({ violators }: ViolatorsTableProps) => {
  const navigate = useNavigate();

  const handleRowClick = (id: string) => {
    navigate(`/detail/${id}`);
  };

  const handleDelete = () => {};

  const handleEdit = () => {};

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-color4 hover:bg-color4">
            <TableHead className="font-semibold">Name</TableHead>
            <TableHead className="font-semibold w-[100px]">Age</TableHead>
            <TableHead className="font-semibold w-[100px]">Sex</TableHead>
            <TableHead className="font-semibold w-[180px]">
              Latest Violation
            </TableHead>
            <TableHead className="font-semibold w-[150px]">
              Violations
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {violators.map((violator, index) => (
            <TableRow
              onClick={() => handleRowClick(violator.id)}
              key={index}
              className="hover:bg-muted/40 bg-color6 group cursor-pointer"
            >
              <TableCell className="font-medium">
                {`${violator.first_name} ${violator.last_name}`}
              </TableCell>
              <TableCell>{getAge(violator.date_of_birth) || "N/A"}</TableCell>
              <TableCell>{violator.sex}</TableCell>
              <TableCell>
                {getLatestViolationDate(
                  violator.Violations
                )?.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }) || "N/A"}
              </TableCell>
              <TableCell className="flex items-center justify-between">
                <Badge
                  variant={
                    violator.Violations.length > 1 ? "destructive" : "secondary"
                  }
                >
                  {violator.Violations.length}{" "}
                  {violator.Violations.length === 1
                    ? "violation"
                    : "violations"}
                </Badge>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <OptionsButton
                    onDeleteButtonCLick={handleDelete}
                    onEditButtonClick={handleEdit}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ViolatorsTable;
