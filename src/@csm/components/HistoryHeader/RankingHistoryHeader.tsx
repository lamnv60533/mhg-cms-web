import UISelect from "@csm/form-components/UISelect";
import { Box } from "@mui/material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import UIDatePicker from "@csm/form-components/UIDatePicker";
import { rankingStatusOption, rankingTypeOption } from "@csm/types/RankingHistory";

const RankingHistoryHeader = ({ control }) => {
  const { messages } = useIntl();

  return (
    <Box
      component="form"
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
        name="rankingType"
        rules={{ required: "Trường này bắt buộc chọn" }}
        control={control}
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
        control={control}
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
  );
}

export default RankingHistoryHeader