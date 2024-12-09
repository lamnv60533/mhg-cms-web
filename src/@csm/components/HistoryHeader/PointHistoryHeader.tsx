import UISelect from "@csm/form-components/UISelect";
import { Box } from "@mui/material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import UIDatePicker from "@csm/form-components/UIDatePicker";
import { accumulationMethodOption } from "@csm/types/PointHistory";
import { subCategories } from "@crema/hooks/useInit";

const PointHistoryHeader = ({ control }) => {
  const { messages } = useIntl();

  const optionSubIndustry = subCategories.value.map((item) => ({
    label: item.name,
    value: item.id
  }));

  return (
    <Box
      component="form"
      bgcolor={"#fff"}
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 5,
        width: "100%",
        justifyContent: "space-between"
      }}
      gap={5}
    >
      <Controller
        name="dateFrom"
        control={control}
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
        control={control}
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
        control={control}
        render={({ field, fieldState }) => (
          <UISelect
            multiple
            fieldState={fieldState}
            options={accumulationMethodOption}
            label={`${messages["table.pointHistoryList.accumulationType"] as string}`}
            {...field}
            placeholder={messages["multiselect.placeholder"] as string}
          />
        )}
      />
      <Controller
        name="subCategory"
        control={control}
        render={({ field, fieldState }) => (
          <UISelect
            multiple
            fieldState={fieldState}
            options={optionSubIndustry}
            label={`${messages["table.pointHistoryList.subIndustry"] as string}`}
            {...field}
            placeholder={messages["multiselect.placeholder"] as string}
          />
        )}
      />
    </Box>
  );
};

export default PointHistoryHeader;
