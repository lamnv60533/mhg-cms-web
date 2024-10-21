import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider"
// import { postDataApi } from "@crema/hooks/APIHooks"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { defaultPoints } from "../../utils/constant"

export const usePointsForm = ({ defaultValues = defaultPoints }) => {
  const navigate = useNavigate()
  const methods = useForm({ defaultValues })
  const infoViewActionsContext = useInfoViewActionsContext()

  const handleBack = () => navigate("/survey-type", { replace: true })

  const onSubmit = async (data: {
    title: string
    present: string
    method: string
    dateFrom: string
    dateTo: string
    subIndustry: string
    money: string
    point: string
    status: string
  }) => {
    try {
      console.log({ data })
      //   await postDataApi("points-create", infoViewActionsContext, data)
      infoViewActionsContext.showMessage("Survey type created successfully!")
      navigate("/points")
    } catch (error) {
      console.error(error)
    }
  }

  return {
    methods,
    handleBack,
    onSubmit,
  }
}
