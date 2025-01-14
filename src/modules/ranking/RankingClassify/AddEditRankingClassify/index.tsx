import { Fonts, RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { Status } from "@csm/constants/AppEnums";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { CharterRespond, CharterTableType } from "@csm/types/Ranking";
import { Box } from "@mui/material";
import { useMemo } from "react";
import { Controller, FormProvider } from "react-hook-form";
import { useIntl } from "react-intl";
import { useLocation } from "react-router-dom";
import { useRankingClassifyForm } from "../../../../hooks/ranking/useRankingClassifyForm";
import {
  defaultRankingClassifyType,
  optionStatus
} from "../../../../utils/constant";

interface AddEditRankingClassifyProps {
  isEdit: boolean;
}

const AddEditRankingClassify = ({ isEdit }: AddEditRankingClassifyProps) => {
  const location = useLocation();
  const { rankingClassifyProp } = location.state || {};
  const defaultValues = isEdit
    ? rankingClassifyProp
    : defaultRankingClassifyType;
  const { messages } = useIntl();
  const { methods, handleBack, onSubmit } = useRankingClassifyForm({
    isEdit,
    defaultValues
  });
  const { data: rankingRule } = useCommonGetList<
    CharterRespond,
    CharterTableType
  >({
    url: "/ranking-rule",
    mapData: (item) => {
      return {
        id: item?.id || "",
        name: item?.name || "",
        desc: item?.description || "",
        month: item?.duration_in_months || 0,
        status: item?.status
      };
    },
    permittedRole: [RoutePermittedRoleWrite.RankingClassify]
  });

  const optionRule = useMemo(
    () =>
      rankingRule
        .filter((item) => item.status === Status.active)
        .map((item) => ({
          label: item?.name || "",
          value: item?.id || ""
        })),

    [rankingRule]
  );

  return (
    <Box>
      <Box display={"flex"} justifyContent={"space-between"} mb={9}>
        <Box
          component="h2"
          sx={{
            color: "#191B1C",
            mb: { xs: 4, sm: 4, xl: 6 },
            fontSize: 20,
            fontWeight: Fonts.BOLD
          }}
        >
          <IntlMessages
            id={`${isEdit ? "ranking.edit.title" : "ranking.create.title"}`}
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
                isAsterisk
                fieldState={fieldState}
                label={`${messages["table.ranking.name"] as string}`}
                placeholder={messages["table.ranking.name"] as string}
              />
            )}
          />
          <Controller
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="desc"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                field={field}
                fieldState={fieldState}
                label={`${messages["table.ranking.desc"] as string}`}
                placeholder={messages["table.ranking.desc"] as string}
              />
            )}
          />
          <Controller
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="revenueFrom"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                isNumber
                field={field}
                isAsterisk
                fieldState={fieldState}
                label={`${messages["table.ranking.revenueFrom"] as string}`}
                placeholder={messages["table.ranking.revenueFrom"] as string}
              />
            )}
          />
          <Controller
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="revenueTo"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                isNumber
                field={field}
                isAsterisk
                fieldState={fieldState}
                label={`${messages["table.ranking.revenueTo"] as string}`}
                placeholder={messages["table.ranking.revenueTo"] as string}
              />
            )}
          />
          <Controller
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="point_amount"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                isNumber
                field={field}
                isAsterisk
                fieldState={fieldState}
                label={`${messages["table.ranking.point_amount"] as string}`}
                placeholder={messages["table.ranking.point_amount"] as string}
              />
            )}
          />
          <Controller
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="price"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                isNumber
                field={field}
                fieldState={fieldState}
                isAsterisk
                label={`${messages["table.ranking.price"] as string}`}
                placeholder={messages["table.ranking.price"] as string}
              />
            )}
          />
          <Controller
            name="up_ranked_point"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UIInput
                isNumber
                field={field}
                fieldState={fieldState}
                label={`${messages["table.ranking.up_ranked_point"] as string}`}
                placeholder={
                  messages["table.ranking.up_ranked_point"] as string
                }
              />
            )}
          />
          <Controller
            rules={{ required: "Trường này bắt buộc nhập" }}
            name="rankingRule"
            control={methods.control}
            render={({ field, fieldState }) => (
              <UISelect
                fieldState={fieldState}
                isAsterisk
                label={`${messages["table.ranking.rankingRule"] as string}`}
                placeholder={messages["table.ranking.rankingRule"] as string}
                options={optionRule}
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
                name="status"
                options={optionStatus}
                label={`${messages["survey.create.status"] as string}`}
                {...field}
              />
            )}
          />
        </Box>
      </FormProvider>
    </Box>
  );
};

export default AddEditRankingClassify;
