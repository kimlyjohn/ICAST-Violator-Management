import { Violation } from "../../types/violator.types";
import { Card, CardContent } from "../ui/card";
import { Calendar } from "lucide-react";
import { Badge } from "../ui/badge";
import OptionsButton from "../OptionsButton";

const ViolationsCard = ({ ...violation }: Partial<Violation>) => {
  const date = new Date(violation.violation_date!).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const handleDelete = () => {};

  const handleEdit = () => {};

  return (
    <Card key={violation.id} className="overflow-hidden">
      <CardContent className="p-0">
        <div className="bg-muted p-4">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
              <span className="text-xs sm:text-sm font-medium">{date}</span>
              <OptionsButton
                onDeleteButtonCLick={handleDelete}
                onEditButtonClick={handleEdit}
              />
            </div>
            <Badge variant={violation.paid ? "success" : "destructive"}>
              {violation.paid ? "Paid" : "Unpaid"}
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {violation.violation_place}
          </p>
        </div>
        <div className="p-4 space-y-2">
          <div className="flex justify-between">
            <span className="text-xs sm:text-sm font-medium">
              Apprehender Name
            </span>
            <span className="text-xs sm:text-sm">
              {violation.apprehender_name}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs sm:text-sm font-medium">OR No.</span>
            <span className="text-xs sm:text-sm">{violation.OR_number || "N/A"}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs sm:text-sm font-medium">
              Violator Type
            </span>
            <Badge variant="secondary" className="text-xs">
              {violation.violator_type}
            </Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-xs sm:text-sm font-medium">
              Apprehender Type
            </span>
            <Badge variant="secondary" className="text-xs">
              {violation.apprehender_type}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ViolationsCard;
