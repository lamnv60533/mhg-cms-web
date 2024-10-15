import { postDataApi } from "@crema/hooks/APIHooks";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { defaultSurveyType } from "../utils/constant";

export const useSurveyTypeForm = ({ defaultValues = defaultSurveyType }) => {
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues,
  });
  const infoViewActionsContext = useInfoViewActionsContext();

  const updateSurveyStatus = (status) => {
    methods.setValue("status", status);
  };

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = (data: {
    name: string;
    describe: string;
    status: string;
    note: string;
  }) => {
    const dataPost = {
      ...data,
      status: data.status === "active" ? true : false,
      id: "123",
    };

    postDataApi("/kind-survey", infoViewActionsContext, dataPost)
      .then(() => {
        // infoViewActionsContext.showMessage("Survey type created successfully!");
        // navigate("/survey-types");
      })
      .catch((error) => {
        console.log({ error });
      });

    console.log({ dataPost });
  };

  return {
    methods,
    handleBack,
    onSubmit,
    updateSurveyStatus,
  };
};