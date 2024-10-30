import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider"
// import { postDataApi } from "@crema/hooks/APIHooks"
import { postDataApi } from "@crema/hooks/APIHooks"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { defaultGifts } from "../../utils/constant"

export const useGiftsForm = ({ defaultValues = defaultGifts, isEdit }) => {
  const navigate = useNavigate()
  const methods = useForm({ defaultValues })
  const infoViewActionsContext = useInfoViewActionsContext()

  const handleBack = () => navigate("/gifts", { replace: true })

  const onSubmit = async (data: {
    id?: string
    productsId: string
    numberConvert: string
    unitId: string
    pointConvert: string
    industry?: string
    subIndustry?: string
    status: string
  }) => {
    try {
      const transformedData = {
        id: isEdit ? data.id : undefined,
        redemption_quantity: parseInt(data.numberConvert, 10),
        redemption_points: parseInt(data.pointConvert, 10),
        status: data.status,
        unit: { id: data.unitId },
        products: { id: data.productsId },
      }
      await postDataApi(
        "gift-redemption",
        infoViewActionsContext,
        transformedData
      )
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
