import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { UnitItem } from "@csm/constants/AppInterfaces";
import { useCallback } from "react";
import { postDataApi } from "../APIHooks";

const useAddEditUnits = () => {
  const infoViewActionsContext = useInfoViewActionsContext();

  const addEditUnits = useCallback((data: UnitItem) => {
    return postDataApi("/unit", infoViewActionsContext, data);
  }, []);

  return { addEditUnits };
};

export default useAddEditUnits;
