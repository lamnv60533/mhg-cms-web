import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider"
import { patchDataApi, postDataApi } from "@crema/hooks/APIHooks"
import dayjs from "dayjs"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { defaultPoints } from "../../utils/constant"

export const usePointsForm = ({
  defaultValues = defaultPoints,
  isEdit = false,
}) => {
  const navigate = useNavigate()

  const methods = useForm({
    defaultValues: {
      ...defaultValues,
      dateTo: dayjs(defaultValues.dateTo),
      dateFrom: dayjs(defaultValues.dateFrom),
    },
  })
  const infoViewActionsContext = useInfoViewActionsContext()

  const handleBack = () => navigate("/points", { replace: true })

  const onSubmit = async (data: {
    id?: string
    title: string
    present: string
    method: string
    dateFrom: string | dayjs.Dayjs
    dateTo: string | dayjs.Dayjs
    subIndustry: string
    money: string
    point: string
    status: string
  }) => {
    try {
      if (isEdit) {
        await patchDataApi(`points-master/${defaultValues?.id}`, infoViewActionsContext, {
          title: data.title,
          accumulation_method: data.method,
          start_date: data.dateFrom,
          end_date: data.dateTo,
          price: +data.money,
          point_amount: +data.point,
          status: data.status,
          subCategoryId: data.subIndustry,
          descriptions: data.present,
        })
      } else {
        await postDataApi("points-master", infoViewActionsContext, {
          title: data.title,
          accumulation_method: data.method,
          start_date: data.dateFrom,
          end_date: data.dateTo,
          price: +data.money,
          point_amount: +data.point,
          status: data.status,
          subCategoryId: data.subIndustry,
          descriptions: data.present,
        })
      }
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
