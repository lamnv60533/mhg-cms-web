import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import { Status } from "@csm/constants/AppEnums";
import UIDatePicker from "@csm/form-components/UIDatePicker";
import UISelect from "@csm/form-components/UISelect";
import { rankingStatusOption } from "@csm/types/RankingHistory";
import { Box } from "@mui/material";
import { useMemo } from "react";
import { Controller } from "react-hook-form";
import { useIntl } from "react-intl";
import { useRankingClassify } from "../../../hooks/ranking/useRankingClassify";

const RankingHistoryHeader = ({ control }) => {
  const { messages } = useIntl();
  const { data: rankingTypeData } = useRankingClassify({
    permittedRole: [RoutePermittedRoleWrite.RankingClassify]
  });

  const optionRanking = useMemo(
    () =>
      rankingTypeData
        .filter((item) => item.status === Status.active)
        .map((item) => ({
          label: item?.name || "",
          value: item?.id || ""
        })),

    [rankingTypeData]
  );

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
        name="rankingType"
        rules={{ required: "Trường này bắt buộc chọn" }}
        control={control}
        render={({ field, fieldState }) => (
          <UISelect
            fieldState={fieldState}
            options={optionRanking}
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
};

export default RankingHistoryHeader;
