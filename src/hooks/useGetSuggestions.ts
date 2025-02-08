import { CaughtViolator, Violator } from "@/types/violator.types";
import supabase from "@/utils/supabase";
import { PostgrestError } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

const useGetSuggestions = (details: string, input: string) => {
  const [results, setResults] = useState<Violator[]>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<PostgrestError>();

  useEffect(() => {
    const getSuggestions = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("CaughtViolators")
        .select()
        .textSearch("first_name", input);

      if (error) {
        setError(error);
        console.log(error)
        return;
      }

      console.log(data)

      setResults(data);

      setLoading(false);
    };
    getSuggestions();
  }, [input]);

  return { results, loading, error };
};

export default useGetSuggestions;
