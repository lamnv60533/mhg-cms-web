import { signal } from "@preact/signals-react";
import { useCallback } from "react";

export const categories = signal([]);
const useInitMasterData = () => {
  const getCategories = useCallback(async () => {
    try {
      const response = await fetch("/sub-category");
      const data = await response.json();
      categories.value = data.categories;
    } catch (error) {
      console.error(error);
    }
  }, []);

  return { getCategories };
};

export default useInitMasterData;
