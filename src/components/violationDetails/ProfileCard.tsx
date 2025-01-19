import type { CaughtViolator } from "@/types/violator.types";

import { Card, CardContent } from "../ui/card"

import { Badge } from "@/components/ui/badge";
import { User, MapPin, Building2 } from "lucide-react";
import getAge from "@/utils/getAge";

interface ProfileCardProps {
caughtViolator: CaughtViolator | undefined;
}

const ProfileCard = ({caughtViolator}: ProfileCardProps) => {
  return (
    <Card className="md:col-span-2 bg-color5 border border-color2">
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold">
                    {caughtViolator?.first_name} {caughtViolator?.last_name}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Violator Profile
                  </p>
                </div>
                <Badge variant="destructive" className="mt-2 sm:mt-0">
                  {caughtViolator?.Violations.length} {caughtViolator!.Violations.length > 1 ? "Violations" : "Violation"}
                </Badge>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Personal Details
                    </p>
                    <p className="text-sm font-medium">
                      {`${caughtViolator?.sex || "N/A"}, ${getAge(
                        caughtViolator?.date_of_birth!
                      )} years old, ${caughtViolator?.civil_status || "N/A"}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Address
                    </p>
                    <p className="text-sm font-medium">
                      {caughtViolator?.address || "N/A"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Institution
                    </p>
                    <p className="text-sm font-medium">
                      {caughtViolator?.institution || "N/A"}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
  )
}

export default ProfileCard