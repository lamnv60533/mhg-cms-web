import UISelect from "@csm/form-components/UISelect";
import { Box } from "@mui/material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import UIDatePicker from "@csm/form-components/UIDatePicker";

const pointRedemptionTypeOption = [
    {
      label: "Points",
      value: "points",
    },
    {
      label: "Cash",
      value: "cash",
    },
  ];
  
  const subCategoryOption = [
    {
      label: "Retail",
      value: "retail",
    },
    {
      label: "E-commerce",
      value: "ecommerce",
    },
    {
      label: "Telecom",
      value: "telecom",
    },
  ];

const PointHistoryHeader = () => {
    const { messages } = useIntl();

    const onSubmit = (data: any) => {

    };
    
    const methods = useForm({
        defaultValues: {
          dateFrom: null,
          dateTo: null,
          pointRedemptionType: pointRedemptionTypeOption[0].value,
          subCategory: subCategoryOption[0].value,
        },
      });
    

    return (
        <FormProvider {...methods}>
          <Box
            component="form"
            onSubmit={methods.handleSubmit(onSubmit)}
            bgcolor={"#fff"}
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 5,
              width: "100%",
              justifyContent: "space-between",
            }}
            gap={5}
          >
            <Controller
              name="dateFrom"
              rules={{ required: "Trường này bắt buộc chọn" }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UIDatePicker
                  label={`${messages["notify.from"] as string}`}
                  fieldState={fieldState}
                  field={field}
                  format="DD/MM/YYYY"
                />
              )}
            />
            <Controller
              name="dateTo"
              rules={{ required: "Trường này bắt buộc chọn" }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UIDatePicker
                  label={`${messages["notify.to"] as string}`}
                  fieldState={fieldState}
                  field={field}
                  format="DD/MM/YYYY"
                />
              )}
            />
            <Controller
              name="pointRedemptionType"
              rules={{ required: "Trường này bắt buộc chọn" }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UISelect
                  fieldState={fieldState}
                  options={pointRedemptionTypeOption}
                  label={`${messages["table.pointHistoryList.accumulationType"] as string}`}
                  {...field}
                />
              )}
            />
            <Controller
              name="subCategory"
              rules={{ required: "Trường này bắt buộc chọn" }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UISelect
                  fieldState={fieldState}
                  options={subCategoryOption}
                  label={`${messages["table.pointHistoryList.subIndustry"] as string}`}
                  {...field}
                />
              )}
            />
          </Box>
        </FormProvider>
    );
}

export default PointHistoryHeader