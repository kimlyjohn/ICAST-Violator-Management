import { Card, CardTitle, CardHeader, CardContent } from "../ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { Search, Filter, SortDesc } from "lucide-react";
import { Input } from "../ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import ViolationsCard from "./ViolationsCard";
import { useEffect, useState } from "react";

import type { Violation } from "@/types/violator.types";

interface ViolationHistoryProps {
  violations: Violation[];
  filteredViolations: Violation[];
  setFilteredViolations: (violations: Violation[]) => void;
}

const ViolationHistory = ({
  violations,
  filteredViolations,
  setFilteredViolations,
}: ViolationHistoryProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (searchTerm) {
      setFilteredViolations(
        violations.filter(
          (violation) =>
            violation.violation_place
              .toLowerCase()
              .includes(searchTerm.toLowerCase()) ||
            violation.apprehender_name
              .toLowerCase()
              .includes(searchTerm.toLowerCase()) ||
            violation.OR_number?.toString().includes(searchTerm) || "N/A"
        )
      );
    } else {
      setFilteredViolations(violations); // Reset when searchTerm is empty
    }
  }, [searchTerm, violations]);

  return (
    <Card className="bg-color5 border border-color2 min-h-[375px]">
      <CardHeader>
        <CardTitle className="text-lg sm:text-xl">Violation History</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0 mb-4">
            <TabsList className="grid w-full grid-cols-3 sm:w-auto">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="paid">Paid</TabsTrigger>
              <TabsTrigger value="unpaid">Unpaid</TabsTrigger>
            </TabsList>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <div className="relative w-full sm:w-auto">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search violations..."
                  className="pl-8 w-full sm:w-[200px] bg-white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full sm:w-auto"
                    >
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Last 30 days</DropdownMenuItem>
                    <DropdownMenuItem>Last 3 months</DropdownMenuItem>
                    <DropdownMenuItem>Last year</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full sm:w-auto"
                    >
                      <SortDesc className="h-4 w-4 mr-2" />
                      Sort
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Date (Newest)</DropdownMenuItem>
                    <DropdownMenuItem>Date (Oldest)</DropdownMenuItem>
                    <DropdownMenuItem>Location</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
          <TabsContent value="all" className="mt-0">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredViolations.map((violation) => (
                <ViolationsCard
                  key={violation.id}
                  violations={violations}
                  setViolations={setFilteredViolations}
                  {...violation}
                />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="paid" className="mt-0">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredViolations
                .filter((violation) => violation.paid)
                .map((violation) => (
                  <ViolationsCard
                    key={violation.id}
                    violations={violations}
                    setViolations={setFilteredViolations}
                    {...violation}
                  />
                ))}
            </div>
          </TabsContent>
          <TabsContent value="unpaid" className="mt-0">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredViolations
                .filter((violation) => !violation.paid)
                .map((violation) => (
                  <ViolationsCard
                    key={violation.id}
                    violations={violations}
                    setViolations={setFilteredViolations}
                    {...violation}
                  />
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default ViolationHistory;
