import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider"
// import { postDataApi } from "@crema/hooks/APIHooks"
import { getFormattedDate } from "@crema/helpers/DateHelper"
import dayjs from "dayjs"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { defaultPoints } from "../../utils/constant"

export const usePointsForm = ({ defaultValues = defaultPoints }) => {
  const navigate = useNavigate()
  const methods = useForm({
    defaultValues: {
      ...defaultValues,
      dateTo: dayjs(defaultValues.dateFrom),
      dateFrom: dayjs(defaultValues.dateTo),
    },
  })
  const infoViewActionsContext = useInfoViewActionsContext()

  const handleBack = () => navigate("/points", { replace: true })

  const onSubmit = async (data: {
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
      console.log({
        ...data,
        dateFrom: getFormattedDate(data.dateFrom, "DD/MM/YYYY"),
        dateTo: getFormattedDate(data.dateTo, "DD/MM/YYYY"),
      })
      return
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
