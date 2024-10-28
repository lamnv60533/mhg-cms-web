import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider"
// import { postDataApi } from "@crema/hooks/APIHooks"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { defaultGifts } from "../../utils/constant"

export const useGiftsForm = ({ defaultValues = defaultGifts }) => {
  const navigate = useNavigate()
  const methods = useForm({ defaultValues })
  const infoViewActionsContext = useInfoViewActionsContext()

  const handleBack = () => navigate("/gifts", { replace: true })

  const onSubmit = async (data: {
    name: string
    numberConvert: string
    unitConvert: string
    pointConvert: string
    industry: string
    subIndustry: string
    status: string
  }) => {
    try {
      console.log({ data })
      //   await postDataApi("points-create", infoViewActionsContext, data)
      infoViewActionsContext.showMessage("Gift redemption created successfully!")
      navigate("/gifts")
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
