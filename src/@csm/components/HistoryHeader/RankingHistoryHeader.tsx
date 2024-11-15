import UISelect from "@csm/form-components/UISelect";
import { Box } from "@mui/material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import UIDatePicker from "@csm/form-components/UIDatePicker";

const rankingTypeOption = [
  {
    label: "Gold",
    value: "gold",
  },
  {
    label: "Silver",
    value: "silver",
  },
  {
    label: "Bronze",
    value: "bronze",
  },
];

  
  const rankingStatusOption = [
    {
      label: "Đang sử dụng",
      value: "active",
    },
    {
      label: "Ngưng sử dụng",
      value: "inactive",
    },
  ];

const RankingHistoryHeader = () => {
    const { messages } = useIntl();

    const onSubmit = (data: any) => {

    };
    
    const methods = useForm({
        defaultValues: {
          dateFrom: null,
          dateTo: null,
          rankingType: rankingTypeOption[0].value,
          rankingStatus: rankingStatusOption[0].value,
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
              name="rankingType"
              rules={{ required: "Trường này bắt buộc chọn" }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UISelect
                  fieldState={fieldState}
                  options={rankingTypeOption}
                  label={`${messages["table.rankingHistoryList.rankingType"] as string}`}
                  {...field}
                />
              )}
            />
            <Controller
              name="rankingStatus"
              rules={{ required: "Trường này bắt buộc chọn" }}
              control={methods.control}
              render={({ field, fieldState }) => (
                <UISelect
                  fieldState={fieldState}
                  options={rankingStatusOption}
                  label={`${messages["table.rankingHistoryList.status"] as string}`}
                  {...field}
                />
              )}
            />
          </Box>
        </FormProvider>
    );
}

export default RankingHistoryHeader