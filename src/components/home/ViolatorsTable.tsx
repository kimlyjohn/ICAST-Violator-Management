import { CaughtViolator, Violator } from "@/types/violator.types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import getAge from "@/utils/getAge";
import getLatestViolationDate from "@/utils/getLatestViolationDate";
import OptionsButton from "@/components/OptionsButton";

import { useNavigate } from "react-router-dom";

import useDelete from "@/hooks/useDelete";
import pushToSupabase from "@/utils/PushToSupabase";

interface ViolatorsTableProps {
  caughtViolators: CaughtViolator[];
  setViolators: (violators: CaughtViolator[]) => void;
}

const ViolatorsTable = ({ caughtViolators, setViolators }: ViolatorsTableProps) => {
  const { deleteData } = useDelete("CaughtViolators");
  const navigate = useNavigate();

  const handleRowClick = (id: string) => {
    navigate(`/detail/${id}`);
  };

  const handleDelete = async (violator: CaughtViolator) => {
    deleteData(violator).then(() => pushToSupabase());
  };

  const removeViolationsProperty = (caughtViolators: CaughtViolator): Violator => {
    const { Violations, ...violator } = caughtViolators;
    return violator as Violator
  }

  return (
    <div className="overflow-x-auto w-full">
      <Table>
        <TableHeader>
          <TableRow className="bg-color4 hover:bg-color4">
            <TableHead className="font-semibold">Name</TableHead>
            <TableHead className="font-semibold w-[100px] hidden md:table-cell">
              Age
            </TableHead>
            <TableHead className="font-semibold w-[100px] hidden md:table-cell">
              Sex
            </TableHead>
            <TableHead className="font-semibold w-[180px] hidden md:table-cell">
              Latest Violation
            </TableHead>
            <TableHead className="font-semibold w-[154px]">
              Violations
            </TableHead>
          </TableRow>
        </TableHeader>
      </Table>
      <ScrollArea className="h-[calc(100vh-17.5rem)] w-full bg-color6">
        <Table>
          <TableBody>
            {caughtViolators.map((violator, index) => (
              <TableRow
                onClick={() => handleRowClick(violator.id)}
                key={index}
                className="hover:bg-muted/70 bg-color6 group cursor-pointer border-color5"
              >
                <TableCell className="font-medium">
                  {`${violator.first_name} ${violator.last_name}`}
                </TableCell>
                <TableCell className="w-[100px] hidden md:table-cell">
                  {getAge(violator.date_of_birth) || "N/A"}
                </TableCell>
                <TableCell className="w-[100px] hidden md:table-cell">
                  {violator.sex}
                </TableCell>
                <TableCell className="w-[180px] hidden md:table-cell">
                  {getLatestViolationDate(
                    violator.Violations
                  )?.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  }) || "N/A"}
                </TableCell>
                <TableCell className="w-[150px]">
                  <div className="flex items-center justify-between space-x-1">
                    <Badge
                      variant={
                        violator.Violations.length > 1
                          ? "destructive"
                          : "secondary"
                      }
                      className="w-[5.5rem] items-center flex justify-center"
                    >
                      {violator.Violations.length}{" "}
                      {violator.Violations.length === 1
                        ? "violation"
                        : "violations"}
                    </Badge>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <OptionsButton
                        data={removeViolationsProperty(violator)}
                        type="CaughtViolators"
                        onDeleteButtonCLick={() => {
                          handleDelete(violator).then(() => {
                            setViolators(
                              caughtViolators.filter((v) => v.id !== violator.id)
                            );
                          });
                        }}
                      />
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  );
};

export default ViolatorsTable;
