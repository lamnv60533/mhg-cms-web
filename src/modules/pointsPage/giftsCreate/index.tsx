import { Fonts } from "@crema/constants/AppEnums"
import IntlMessages from "@crema/helpers/IntlMessages"
import ButtonRound from "@csm/components/Button/ButtonRound"
import UIInput from "@csm/form-components/UIInput"
import UISelect from "@csm/form-components/UISelect"
import { Box } from "@mui/material"
import { Controller, FormProvider } from "react-hook-form"
import { useIntl } from "react-intl"
import { useLocation } from "react-router-dom"
import { defaultGifts, optionStatus } from "../../../utils/constant"
import { useGiftsForm } from "../../../hooks/gifts/useGiftsForm"

interface GiftsTypeCreateProps {
    isEdit: boolean
}

const optionUnitConvert = [
    {
        label: "Đơn vị 1",
        value: "Đơn vị 1"
    },
    {
        label: "Đơn vị 2",
        value: "Đơn vị 2"
    }
]

const optionIndustry = [
    {
        label: "Ngành hàng 1",
        value: "Ngành hàng 1"
    },
    {
        label: "Ngành hàng 2",
        value: "Ngành hàng 2"
    }
]

const optionSubIndustry = [
    {
        label: "Ngành hàng phụ 1",
        value: "Ngành hàng phụ 1"
    },
    {
        label: "Ngành hàng phụ 2",
        value: "Ngành hàng phụ 2"
    }
]

const GiftsCreate = ({ isEdit }: GiftsTypeCreateProps) => {
    const location = useLocation()
    const { giftsProp } = location.state || {}
    const defaultValues = isEdit ? giftsProp : defaultGifts
    const { messages } = useIntl()
    const { methods, handleBack, onSubmit } = useGiftsForm({ defaultValues })

    return (
        <Box>
            <Box display={"flex"} justifyContent={"space-between"} mb={9}>
                <Box
                    sx={{
                        color: "#191B1C",
                        mb: { xs: 4, sm: 4, xl: 6 },
                        fontSize: 20,
                        fontWeight: Fonts.BOLD,
                    }}
                >
                    <IntlMessages
                        id={`${isEdit ? "gifts.form.edit" : "gifts.form.create"}`}
                        onBack={handleBack}
                    />
                </Box>
                <Box display={"flex"} gap={2}>
                    <ButtonRound onClick={handleBack} customVariant="secondary">
                        {messages["common.cancel"] as string}
                    </ButtonRound>
                    <ButtonRound
                        onClick={methods.handleSubmit(onSubmit)}
                        customVariant="primary"
                    >
                        {messages["common.save"] as string}
                    </ButtonRound>
                </Box>
            </Box>
            <FormProvider {...methods}>
                <Box
                    component="form"
                    onSubmit={methods.handleSubmit(onSubmit)}
                    display={"grid"}
                    gridTemplateColumns={"repeat(3, 1fr)"}
                    gap={5}
                    padding={"40px 28px 80px"}
                    bgcolor={"#fff"}
                    borderRadius={2}
                    mb="18px"
                >
                    <Controller
                        rules={{ required: "Trường này bắt buộc nhập" }}
                        name="name"
                        control={methods.control}
                        render={({ field, fieldState }) => (
                            <UIInput
                                field={field}
                                fieldState={fieldState}
                                label={`${messages["gifts.form.name"] as string}`}
                                placeholder={messages["gifts.form.name"] as string}
                            />
                        )}
                    />
                    <Controller
                        rules={{ required: "Trường này bắt buộc nhập" }}
                        name="numberConvert"
                        control={methods.control}
                        render={({ field, fieldState }) => (
                            <UIInput
                                field={field}
                                fieldState={fieldState}
                                label={`${messages["gifts.form.numberConvert"] as string}`}
                                placeholder={messages["gifts.form.numberConvert"] as string}
                            />
                        )}
                    />
                    <Controller
                        name="unitConvert"
                        control={methods.control}
                        render={({ field, fieldState }) => (
                            <UISelect
                                fieldState={fieldState}
                                name="method"
                                options={optionUnitConvert}
                                label={`${messages["gifts.form.unitConvert"] as string}`}
                                {...field}
                            />
                        )}
                    />
                    <Controller
                        rules={{ required: "Trường này bắt buộc nhập" }}
                        name="pointConvert"
                        control={methods.control}
                        render={({ field, fieldState }) => (
                            <UIInput
                                field={field}
                                fieldState={fieldState}
                                label={`${messages["gifts.form.point"] as string}`}
                                placeholder={messages["gifts.form.point"] as string}
                            />
                        )}
                    />
                    <Controller
                        name="industry"
                        control={methods.control}
                        render={({ field, fieldState }) => (
                            <UISelect
                                fieldState={fieldState}
                                name="method"
                                options={optionIndustry}
                                label={`${messages["gifts.form.industry"] as string}`}
                                {...field}
                            />
                        )}
                    />
                    <Controller
                        name="subIndustry"
                        control={methods.control}
                        render={({ field, fieldState }) => (
                            <UISelect
                                fieldState={fieldState}
                                name="method"
                                options={optionSubIndustry}
                                label={`${messages["gifts.form.subIndustry"] as string}`}
                                {...field}
                            />
                        )}
                    />
                    <Controller
                        name="status"
                        control={methods.control}
                        render={({ field, fieldState }) => (
                            <UISelect
                                fieldState={fieldState}
                                name="method"
                                options={optionStatus}
                                label={`${messages["gifts.form.status"] as string}`}
                                {...field}
                            />
                        )}
                    />
                </Box>
            </FormProvider>
        </Box>
    )
}

export default GiftsCreate
