import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Pencil } from "lucide-react";
import useUpdate from "@/hooks/useUpdate";
import type {
  CaughtViolator,
  Violation,
  Violator,
} from "@/types/violator.types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import pushToSupabase from "@/utils/PushToSupabase";

import { useViolationsStore } from "@/stores/violationsStore";
import { useCaughtViolatorsStore } from "@/stores/caughtViolatorsStore";

interface UpdateSideSheetProps {
  type: "CaughtViolators" | "Violations";
  data: Violator | Violation;
}

const UpdateSideSheet = ({ type, data }: UpdateSideSheetProps) => {
  const { updateData, loading } = useUpdate(type);
  const [formData, setFormData] = useState<Violator | Violation>(data);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  // Local state to control the sheet's open state
  const [open, setOpen] = useState(false);

  // Sync form state with incoming data.
  useEffect(() => {
    setFormData(data);
  }, [data]);

  const handleChange = (name: string, value: string | boolean) => {
    if (name === "paid") {
      setFormData((prev) => ({ ...prev, [name]: value === "Paid" }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    const requiredFields =
      type === "CaughtViolators"
        ? [
            "first_name",
            "last_name",
            "date_of_birth",
            "sex",
            "civil_status",
            "address",
          ]
        : [
            "violation_place",
            "violation_date",
            "violator_type",
            "apprehender_type",
            "apprehender_name",
            "OR_number",
          ];

    requiredFields.forEach((field) => {
      if (!formData[field as keyof (CaughtViolator | Violation)]) {
        newErrors[field] = `${field
          .replace(/_/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase())} is required`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Updating data...");
      await updateData(formData);
      console.log("Data updated");

      if (type === "CaughtViolators") {
        useCaughtViolatorsStore.getState().updateCaughtViolator(
          formData.id,
          formData as CaughtViolator
        );
        console.log("Caught violator updated in store");
      } else {
        useViolationsStore.getState().updateViolation(
          formData.id,
          formData as Violation
        );
        console.log("Violation updated in caught violator store");
      }

      await pushToSupabase();
      console.log("Data pushed to Supabase. Update complete!");
      // Close the side sheet after successful update
      setOpen(false);
    }
  };

  const renderFormFields = () => {
    if (type === "CaughtViolators") {
      const violator = formData as Violator;
      return (
        <>
          <FormField
            label="First Name"
            name="first_name"
            value={violator.first_name}
            onChange={handleChange}
            error={errors.first_name}
          />
          <FormField
            label="Last Name"
            name="last_name"
            value={violator.last_name}
            onChange={handleChange}
            error={errors.last_name}
          />
          <FormField
            label="Middle Name"
            name="middle_name"
            value={violator.middle_name}
            onChange={handleChange}
          />
          <FormField
            label="Date of Birth"
            name="date_of_birth"
            value={violator.date_of_birth}
            onChange={handleChange}
            type="date"
            error={errors.date_of_birth}
          />
          <FormField
            label="Sex"
            name="sex"
            value={violator.sex}
            onChange={handleChange}
            type="select"
            options={["Male", "Female"]}
            error={errors.sex}
          />
          <FormField
            label="Civil Status"
            name="civil_status"
            value={violator.civil_status}
            onChange={handleChange}
            type="select"
            options={["Single", "Married"]}
            error={errors.civil_status}
          />
          <FormField
            label="Address"
            name="address"
            value={violator.address}
            onChange={handleChange}
            error={errors.address}
          />
          <FormField
            label="Institution"
            name="institution"
            value={violator.institution}
            onChange={handleChange}
          />
        </>
      );
    } else {
      const violation = formData as Violation;
      return (
        <>
          <FormField
            label="Violation Place"
            name="violation_place"
            value={violation.violation_place}
            onChange={handleChange}
            error={errors.violation_place}
          />
          <FormField
            label="Violation Date"
            name="violation_date"
            value={violation.violation_date}
            onChange={handleChange}
            type="date"
            error={errors.violation_date}
          />
          <FormField
            label="Violator Type"
            name="violator_type"
            value={violation.violator_type}
            onChange={handleChange}
            type="select"
            options={["Student", "Civilian", "Minor"]}
            error={errors.violator_type}
          />
          <FormField
            label="Apprehender Type"
            name="apprehender_type"
            value={violation.apprehender_type}
            onChange={handleChange}
            type="select"
            options={["Officer", "Agent"]}
            error={errors.apprehender_type}
          />
          <FormField
            label="Apprehender Name"
            name="apprehender_name"
            value={violation.apprehender_name}
            onChange={handleChange}
            error={errors.apprehender_name}
          />
          <FormField
            label="OR Number"
            name="OR_number"
            value={violation.OR_number?.toString() || "N/A"}
            onChange={handleChange}
            error={errors.OR_number}
          />
          <FormField
            label="Paid"
            name="paid"
            value={violation.paid}
            onChange={handleChange}
            type="select"
            options={["Paid", "Unpaid"]}
          />
        </>
      );
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <div
          className="text-sm w-full flex items-center gap-2 hover:bg-muted"
          onClick={() => setOpen(true)}
        >
          <Pencil className="h-4 w-4" /> Edit
        </div>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Update {type}</SheetTitle>
          <SheetDescription>
            Update the information of the{" "}
            {type === "CaughtViolators" ? "violator" : "violation"}.
          </SheetDescription>
        </SheetHeader>
        <form className="space-y-4 py-4">
          {renderFormFields()}
          <SheetFooter>
            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full"
            >
              {loading ? "Updating..." : "Update"}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
};

interface FormFieldProps {
  label: string;
  name: string;
  value: string | boolean;
  onChange: (name: string, value: string | boolean) => void;
  type?: "text" | "date" | "select";
  options?: string[];
  error?: string;
}

const FormField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  options,
  error,
}: FormFieldProps) => {
  return (
    <div className="grid grid-cols-4 items-center gap-4">
      <Label htmlFor={name} className="text-right">
        {label}
      </Label>
      <div className="col-span-3 space-y-1">
        {type === "select" ? (
          <Select
            value={
              typeof value === "boolean" ? (value ? "Paid" : "Unpaid") : value
            }
            onValueChange={(newValue) => onChange(name, newValue)}
          >
            <SelectTrigger>
              <SelectValue placeholder={`Select ${label.toLowerCase()}`} />
            </SelectTrigger>
            <SelectContent>
              {options?.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <Input
            id={name}
            name={name}
            value={value.toString()}
            onChange={(e) => onChange(name, e.target.value)}
            type={type}
          />
        )}
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    </div>
  );
};

export default UpdateSideSheet;
