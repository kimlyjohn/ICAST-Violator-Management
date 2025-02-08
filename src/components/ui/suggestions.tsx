import useGetSuggestions from "@/hooks/useGetSuggestions";
import { Violator } from "@/types/violator.types";
import supabase from "@/utils/supabase";
import { useEffect, useRef, useState } from "react";
import { FormData } from "../../types/formData.type";

const Suggestions = ({
  input,
  details,
  suggestionsRef,
  setFormData,
}: {
  input: string;
  details: string;
  suggestionsRef: React.RefObject<HTMLDivElement>;
  setFormData: React.Dispatch<
    React.SetStateAction<
      import("c:/Users/there/OneDrive/Documents/GitHub/Rops-ICAST-Violator-Management/src/types/formData.type").FormData
    >
  >;
}) => {
  // const { results, loading } = useGetSuggestions(input, details);
  const [results, setResults] = useState<Violator[]>();
  const [active, setActive] = useState<boolean>(true);

  const detailsConverter = (name: string) => {
    switch (name) {
      case "FirstName":
        return "first_name";

      case "LastName":
        return "last_name";

      case "MiddleName":
        return "middle_name";
    }
  };


  useEffect(() => {
    const getSuggestions = async () => {
      const source = detailsConverter(details);
      const { data } = await supabase
        .from("CaughtViolators")
        .select()
        .ilike(source!, `%${input}%`);

      setResults(data!);
    };
    getSuggestions();
    setActive(true);
  }, [input]);

  useEffect(() => {
    const handler = (event: Event) => {
      if (!suggestionsRef.current!.contains(event.target as Node)) {
        setActive(false);
      }
    };
    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  });

  const handleSuggestionClicked = (result: Violator) => {
    setFormData((prev) => {
      const updatedFields: FormData = { ...prev };
      console.log(details)

      switch (details) {
        case "FirstName":
          updatedFields.FirstName = result.first_name;
          break;
        case "LastName":
          updatedFields.LastName = result.last_name;
          break;
        case "MiddleName":
          updatedFields.MiddleName = result.middle_name;
          break;
        default:
          return prev; 
      }

      return {
        ...prev,
        ...updatedFields,
      };
    });
    setTimeout(() => {
      setActive(false);
    }, 200);
  };

  if (input && results && results?.length !== 0 && active)
    return (
      <div className="absolute bg-white w-full border border-black rounded-md z-50">
        {results!.map((result) => {
          return (
            <button
              key={result.id}
              className="w-full flex px-2 py-2 hover:bg-muted/10 rounded"
              name={details}
              onClick={() => {
                handleSuggestionClicked(result);
              }}>
              {details === "FirstName" && result.first_name}
              {details === "LastName" && result.last_name}
              {details === "MiddleName" && result.middle_name}
            </button>
          );
        })}
      </div>
    );
};

export default Suggestions;
