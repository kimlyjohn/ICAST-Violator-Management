import { Violation } from "../../types/violator.types";
import { Card, CardContent } from "../ui/card";
import { Calendar } from "lucide-react";
import { Badge } from "../ui/badge";
import OptionsButton from "../OptionsButton";
import useDelete from "@/hooks/useDelete";
import pushToSupabase from "@/utils/PushToSupabase";

interface ViolationsCardProps {
  violations: Violation[];
  setViolations: (violations: Violation[]) => void;
}

const ViolationsCard = ({
  setViolations,
  violations,
  ...violation
}: Violation & ViolationsCardProps) => {
  const date = new Date(violation.violation_date!).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const { deleteData } = useDelete("Violations");

  const handleDelete = async (violation: Violation) => {
    deleteData(violation).then(() => pushToSupabase());
  };

  // const handleEdit = () => {};

  return (
    <Card key={violation.id} className="overflow-hidden">
      <CardContent className="p-0">
        <div className="bg-muted p-4">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
              <span className="text-xs sm:text-sm font-medium">{date}</span>
              <OptionsButton
                type="Violations"
                data={violation}
                onDeleteButtonCLick={() => {
                  handleDelete(violation).then(() =>
                    setViolations(
                      violations.filter((v) => v.id !== violation.id)
                    )
                  );
                }}
              />
            </div>
            <Badge variant={violation.paid ? "success" : "destructive"}>
              {violation.paid ? "Paid" : "Unpaid"}
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {violation.violation_place || "N/A"}
          </p>
        </div>
        <div className="p-4 space-y-2">
          <div className="flex justify-between">
            <span className="text-xs sm:text-sm font-medium">
              Apprehender Name
            </span>
            <span className="text-xs sm:text-sm">
              {violation.apprehender_name || "N/A"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs sm:text-sm font-medium">OR No.</span>
            <span className="text-xs sm:text-sm">
              {violation.OR_number || "N/A"}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs sm:text-sm font-medium">
              Violator Type
            </span>
            <Badge variant="secondary" className="text-xs">
              {violation.violator_type || "N/A"}
            </Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-xs sm:text-sm font-medium">
              Apprehender Type
            </span>
            <Badge variant="secondary" className="text-xs">
              {violation.apprehender_type || "N/A"}
            </Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-xs sm:text-sm font-medium">
              Smoking Product Type
            </span>
            <Badge variant="secondary" className="text-xs">
              {violation.smoking_product || "N/A"}
            </Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-xs sm:text-sm font-medium">
              Cigarette brand
            </span>
            <Badge variant="secondary" className="text-xs">
              {violation.cigarette_brand === "NONE" || !violation.cigarette_brand ? "N/A" : violation.cigarette_brand}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ViolationsCard;
