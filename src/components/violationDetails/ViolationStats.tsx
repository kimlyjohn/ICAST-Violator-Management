import type { Violation } from "@/types/violator.types";

import { Card, CardContent } from "@/components/ui/card";
import getLatestViolationDate from "@/utils/getLatestViolationDate";

interface ViolationStatsProps {
  violations: Violation[];
}

const FINE_COST: number = 1000;

const ViolationStats = ({ violations }: ViolationStatsProps) => {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-2 md:grid-rows-2">
      <Card className="bg-color5 border border-color2">
        <CardContent className="p-4">
          <p className="text-xs sm:text-sm text-muted-foreground">Total Fine</p>
          <p className="text-lg sm:text-2xl font-bold">
            ₱{violations.length * FINE_COST}.00
          </p>
        </CardContent>
      </Card>
      <Card className="bg-color5 border border-color2">
        <CardContent className="p-4">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Last Violation
          </p>
          <p className="text-lg sm:text-2xl font-bold">
            {getLatestViolationDate(violations)?.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            }) || "N/A"}
          </p>
        </CardContent>
      </Card>
      <Card className="bg-color5 border border-color2">
        <CardContent className="p-4">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Paid Violations
          </p>
          <p className="text-lg sm:text-2xl font-bold">
            {violations.filter((v) => v.paid).length}
          </p>
        </CardContent>
      </Card>
      <Card className="bg-color5 border border-color2">
        <CardContent className="p-4">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Unpaid Violations
          </p>
          <p className="text-lg sm:text-2xl font-bold">
            {violations.filter((v) => !v.paid).length}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ViolationStats;
