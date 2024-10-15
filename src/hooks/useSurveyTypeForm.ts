import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { defaultSurveyType } from "../utils/constant"



export const useSurveyTypeForm = ({ defaultValues = defaultSurveyType }) => {
  const navigate = useNavigate()
  const methods = useForm({
    defaultValues,
  })

  const updateSurveyStatus = (status) => {
    methods.setValue("status", status);
  };

  const handleBack = () => {
    navigate(-1)
  }

  const onSubmit = (data) => {
    console.log(data)
  }

  return {
    methods,
    handleBack,
    onSubmit,
    updateSurveyStatus
  }
}
