import { useRef } from "react";
import { FormData } from "../../types/formData.type";
import Suggestions from "../ui/suggestions";

interface Props {
  formData: FormData;
  errors: FormData;
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLButtonElement
    >
  ) => void;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  checkViolatorExists: (value: Partial<FormData>) => Promise<boolean>;
}

const PersonalDetails = ({
  formData,
  errors,
  handleChange,
  setFormData,
}: Props) => {
  const suggestionsRef = useRef<HTMLDivElement>(null);

  return (
    <div className="text-black flex flex-col w-full">
      <h2 className="font-semibold text-lg mb-4">Personal Details</h2>
      <div
        className="flex flex-col gap-2"
        ref={suggestionsRef}>
        {/* First Name */}
        <div className="flex-1 relative">
          <label className="block text-sm">First Name:</label>
          <input
            type="text"
            autoComplete="off"
            name="FirstName"
            value={formData.FirstName}
            onChange={handleChange}
            className={`w-full px-3 py-2 border-2 focus:outline-none focus:ring-1 ${
              errors.FirstName ? "focus:ring-red-700" : "focus:ring-gray-700"
            } ${
              errors.FirstName ? "border-red-700" : "border-gray-700"
            } rounded-md`}
            required
          />
          <Suggestions
            input={formData.FirstName}
            details="FirstName"
            suggestionsRef={suggestionsRef}
            setFormData={setFormData}
          />
          {errors.FirstName && (
            <p className="text-red-700 text-sm">{errors.FirstName}</p>
          )}
        </div>

        {/* Last Name */}
        <div className="flex-1 relative">
          <label className="block text-sm">Last Name:</label>
          <input
            type="text"
            autoComplete="off"
            name="LastName"
            value={formData.LastName}
            onChange={handleChange}
            className={`w-full px-3 py-2 border-2 focus:outline-none focus:ring-1 focus:ring-${
              errors.LastName ? "red-700" : "gray-700"
            } ${
              errors.LastName ? "border-red-700" : "border-gray-700"
            } rounded-md`}
            required
          />
          <Suggestions
            input={formData.LastName}
            details="LastName"
            suggestionsRef={suggestionsRef}
            setFormData={setFormData}
          />
          {errors.LastName && (
            <p className="text-red-700 text-sm">{errors.LastName}</p>
          )}
        </div>

        {/* Middle Name */}
        <div className="flex-1 relative">
          <label className="block text-sm">Middle Name:</label>
          <input
            type="text"
            autoComplete="off"
            name="MiddleName"
            value={formData.MiddleName}
            onChange={handleChange}
            className={`w-full px-3 py-2 border-2 focus:outline-none focus:ring-1 focus:ring-${
              errors.MiddleName ? "red-700" : "gray-700"
            } ${
              errors.MiddleName ? "border-red-700" : "border-gray-700"
            } rounded-md`}
          />
          <Suggestions
            input={formData.MiddleName}
            details="MiddleName"
            suggestionsRef={suggestionsRef}
            setFormData={setFormData}
          />
          {errors.MiddleName && (
            <p className="text-red-700 text-sm">{errors.MiddleName}</p>
          )}
        </div>

        <div className="flex-col">
          <label className="block text-sm">Date of Birth:</label>
          <input
            type="date"
            name="DateOfBirth"
            value={formData.DateOfBirth}
            onChange={handleChange}
            className={`w-full px-3 py-2 border-2 focus:outline-none focus:ring-1 focus:ring-${
              errors.DateApprehended ? "red-700" : "gray-700"
            } ${
              errors.DateOfBirth ? "border-red-700" : "border-gray-700"
            } rounded-md`}
            required
          />
          {errors.DateOfBirth && (
            <p className="text-red-700 text-sm">{errors.DateOfBirth}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PersonalDetails;
