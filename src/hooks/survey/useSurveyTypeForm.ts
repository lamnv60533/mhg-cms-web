import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider"
import { postDataApi } from "@crema/hooks/APIHooks"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { defaultSurveyType } from "../../utils/constant"

export const useSurveyTypeForm = ({ defaultValues = defaultSurveyType }) => {
  const navigate = useNavigate()
  const methods = useForm({ defaultValues })
  const infoViewActionsContext = useInfoViewActionsContext()

  const updateSurveyStatus = (status: string) => {
    // methods.setValue("status", status);
  }

  const handleBack = () => navigate("/survey-type", { replace: true })

  const onSubmit = async (data: {
    name: string
    describe: string
    status: string
    note: string
  }) => {
    const dataPost = { ...data, status: data.status === "active" }
    try {
      await postDataApi("/kind-survey", infoViewActionsContext, dataPost)
      infoViewActionsContext.showMessage("Survey type created successfully!")
      navigate("/survey-type")
    } catch (error) {
      console.error(error)
    }
  }

  return {
    methods,
    handleBack,
    onSubmit,

    updateSurveyStatus,
  }
}
