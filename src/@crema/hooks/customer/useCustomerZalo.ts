import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { useState } from "react";
import { uploadFileApi } from "../APIHooks";

const useCustomerZalo = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const infoContextView = useInfoViewActionsContext();

  const importData = async (file: File) => {
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await uploadFileApi(
        "/import/users/excel",
        infoContextView,
        formData
      );

      setLoading(false);
      return response;
    } catch (err: any) {
      setLoading(false);
      setError(err.response?.data?.message || "Import failed");
      throw err;
    }
  };

  return { importData, loading, error };
};

export default useCustomerZalo;
