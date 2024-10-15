import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { TrainingItem } from "@csm/constants/AppInterfaces";
import { useCallback } from "react";
import { postDataApi } from "../APIHooks";

const useTrainingAddEdit = () => {
  const infoViewActionsContext = useInfoViewActionsContext();

  const addEditTraining = useCallback((data: TrainingItem) => {
    return postDataApi("/v1/training", infoViewActionsContext, data);
  }, []);

  return { addEditTraining };
};

export default useTrainingAddEdit;
