import { dialogRef } from "@crema/components/AppConfirmDialog";
import { Fonts } from "@crema/constants/AppEnums";
import { Box, Card, Slide, Tab, Tabs, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

import AppLoader from "@crema/components/AppLoader";
import { joditConfig } from "@crema/constants/defaultConfig";
import IntlMessages from "@crema/helpers/IntlMessages";
import useAddEditCampaign from "@crema/hooks/campaign/useAddEditCampaign";
import { subCategories } from "@crema/hooks/useInit";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { Label } from "@csm/components/Selection/selection.styles";
import SelectionSearch from "@csm/components/Selection/SelectionSearch";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { CampaignItem } from "@csm/constants/AppInterfaces";
import FormContainer from "@csm/form-components/FormContainer";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import JoditEditor from "jodit-react";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useIntl } from "react-intl";
import { stringToNumber } from "../../../../utils/helper";
import PreviewCampaign from "../PreviewCampaign";
import CampaignStatisticsTab from "./CampaignStatisticsTab";

enum CampaignTab {
  Detail = 0,
  Statistics = 1
}

export const AddEditCampaign = ({ isAddNew }: { isAddNew: boolean }) => {
  const location = useLocation();
  const { messages } = useIntl();
  const { selectedProd }: { selectedProd?: CampaignItem } =
    location.state || {}; // Access passed data
  const navigate = useNavigate();
  const editor = useRef(null);
  const [activeTab, setActiveTab] = useState<CampaignTab>(CampaignTab.Detail);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };
  const {
    loading,
    survey,
    training,
    trainingFull,
    surveyFull,
    addEditCampaign
  } = useAddEditCampaign();
  const { control, getValues, handleSubmit, setValue, setError } =
    useForm<CampaignItem>({
      defaultValues: {
        time: selectedProd?.start_date
          ? moment(selectedProd?.start_date).format("HH:mm")
          : "07:00",
        name: selectedProd?.name,
        status: selectedProd?.status ?? Status.active,
        start_date: (selectedProd?.start_date
          ? moment(selectedProd?.start_date)
          : moment()
        ).format("YYYY-MM-DD"),
        end_date: (selectedProd?.end_date
          ? moment(selectedProd?.end_date)
          : moment().add(1, "month")
        ).format("YYYY-MM-DD"),
        sub_categories: selectedProd?.subCategory.map((item) => item.id) ?? [],
        descriptions: selectedProd?.descriptions,
        id: selectedProd?.id,
        trainingId: selectedProd?.trainingId as string | undefined,
        surveyId: selectedProd?.surveyId,
        point_amount: selectedProd?.point_amount ?? 0,
        scheduled_at: (selectedProd?.scheduled_at
          ? moment(selectedProd?.scheduled_at)
          : moment()
        ).format("YYYY-MM-DDTHH:mm"),
        content: selectedProd?.content
      }
    });

  const start_date = useWatch({ control, name: "start_date" });
  const time = useWatch({ control, name: "time" });
  const scheduled_at = useWatch({ control, name: "scheduled_at" });

  useEffect(() => {
    const startDateTime = moment(`${start_date}T${time}`);
    const scheduledAtTime = moment(scheduled_at);

    if (scheduledAtTime.isAfter(startDateTime)) {
      const newScheduledAt = startDateTime
        .subtract(1, "hour")
        .format("YYYY-MM-DDTHH:mm");
      setValue("scheduled_at", newScheduledAt);
    }
  }, [start_date, time, scheduled_at, setValue]);

  const onSubmit = async (data) => {
    let isError = false;
    if (
      data.trainingId &&
      !training.some((item) => item.id === data.trainingId)
    ) {
      setError("trainingId", {
        type: "manual",
        message: "Khóa đào tạo không tồn tại"
      });
      isError = true;
    }
    if (data.surveyId && !survey.some((item) => item.id === data.surveyId)) {
      setError("surveyId", {
        type: "manual",
        message: "Thông tin khảo sát không tồn tại"
      });
      isError = true;
    }
    if (isError) return;

    addEditCampaign({
      ...data,
      trainingId: data.trainingId
        ? {
            id: data.trainingId
          }
        : null,
      surveyId: data.surveyId
        ? {
            id: data.surveyId
          }
        : null,
      sub_categories: data.sub_categories.map((item) => ({
        id: item
      })),
      pointAmount: data.point_amount
        ? stringToNumber(data.point_amount)
        : undefined,
      startDate: moment(`${data.start_date} ${data.time}`).toDate(),
      endDate: moment(data.end_date).toDate(),
      scheduledAt: moment(data.scheduled_at).toDate(),
      type: data.trainingId ? "training" : "survey"
    }).then(() => {
      navigate("/campaign");
    });
  };

  const saveDraft = () => {
    const data = getValues();
    if (
      data.name ||
      data.descriptions ||
      data.sub_categories.length > 0 ||
      data.surveyId
    ) {
      dialogRef.current.show({
        title: "Thông báo",
        message: "Bạn có muốn lưu lại bản nháp không?",
        positive: {
          text: "Có",
          onClick: async () => {
            localStorage.setItem("campaignDraft", JSON.stringify(data));
          }
        },
        negative: {
          text: "Không"
        }
      });
    }
  };

  useEffect(() => {
    if (!isAddNew) return;
    const draft = localStorage.getItem("campaignDraft");
    if (draft) {
      dialogRef.current.show({
        title: "Thông báo",
        message: "Bạn có muốn tải lại bản nháp không?",
        positive: {
          text: "Có",
          onClick: async () => {
            const draftData = JSON.parse(draft);
            Object.keys(draftData).forEach((key) => {
              return setValue(key as keyof CampaignItem, draftData[key]);
            });
            localStorage.removeItem("campaignDraft");
          }
        },
        negative: {
          text: "Không",
          onClick: async () => {
            localStorage.removeItem("campaignDraft");
          }
        }
      });
    }

    return () => {
      saveDraft();
    };
  }, []);

  return (
    <Box height="100%" display="flex" flexDirection="column">
      {loading ? (
        <AppLoader />
      ) : (
        <>
          <Box
            display="flex"
            justifyContent="space-between"
            component="h2"
            sx={{
              mb: 3,
              fontSize: 20,
              fontWeight: Fonts.BOLD
            }}
          >
            <IntlMessages
              id={isAddNew ? "campaign.add" : "campaign.edit"}
              onBack={() => navigate(-1)}
            />
            {activeTab === CampaignTab.Detail && (
              <Box display="flex" gap={5}>
                <Box display={"flex"} gap={2}>
                  <PreviewCampaign
                    training={trainingFull}
                    survey={surveyFull}
                    getData={getValues}
                  />
                  <ButtonRound
                    onClick={() => navigate(-1)}
                    customVariant="secondary"
                  >
                    <IntlMessages id="common.cancel" />
                  </ButtonRound>
                  <ButtonRound
                    onClick={handleSubmit(onSubmit)}
                    customVariant="primary"
                  >
                    <IntlMessages id="common.save" />
                  </ButtonRound>
                </Box>
              </Box>
            )}
          </Box>

          {/* Tabs - only show when editing */}
          {!isAddNew && (
            <Box>
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                TabIndicatorProps={{ sx: { display: "none" } }}
              >
                <Tab
                  label="Chỉnh sửa"
                  sx={{
                    backgroundColor:
                      activeTab === CampaignTab.Detail
                        ? "var(--bg-color6)"
                        : "var(--bg-color5)",
                    border: "1px solid var(--border-color)",
                    borderBottom: 0,
                    borderRadius: "12px 12px 0 0",
                    "&.Mui-selected": {
                      color: "var(--bg-color4)"
                    }
                  }}
                />
                <Tab
                  label="Thống kê"
                  sx={{
                    backgroundColor:
                      activeTab === CampaignTab.Statistics
                        ? "var(--bg-color6)"
                        : "var(--bg-color5)",
                    border: "1px solid var(--border-color)",
                    borderBottom: 0,
                    borderRadius: "12px 12px 0 0",
                    "&.Mui-selected": {
                      color: "var(--bg-color4)"
                    }
                  }}
                />
              </Tabs>
            </Box>
          )}

          {/* Tab Content */}
          {activeTab === CampaignTab.Detail && (
            <FormContainer onSubmit={handleSubmit(onSubmit)}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column"
                }}
              >
                <Slide direction="left" in mountOnEnter unmountOnExit>
                  <Card
                    style={{
                      padding: 20,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      position: "relative",
                      ...(isAddNew
                        ? {}
                        : {
                            borderRadius: "0 12px 12px 12px",
                            border: "1px solid var(--border-color)"
                          })
                    }}
                  >
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 1fr",
                        gap: 5
                      }}
                    >
                      <Controller
                        name="name"
                        rules={{ required: "Tiêu đề không được để trống" }}
                        control={control}
                        render={({ field, fieldState }) => (
                          <UIInput
                            field={field}
                            fieldState={fieldState}
                            label={messages["campaign.name"] as string}
                            placeholder={messages["common.title"] as string}
                          />
                        )}
                      />
                      <Controller
                        name="descriptions"
                        rules={{
                          required: "Mục tiêu chiến dịch không được để trống"
                        }}
                        control={control}
                        render={({ field, fieldState }) => (
                          <UIInput
                            field={field}
                            fieldState={fieldState}
                            label={messages["campaign.target"] as string}
                            placeholder={messages["campaign.target"] as string}
                          />
                        )}
                      />
                      <Controller
                        name="time"
                        rules={{
                          required: "Thời gian bắt đầu không được để trống"
                        }}
                        control={control}
                        render={({ field, fieldState }) => (
                          <UIInput
                            field={{ ...field, type: "time" }}
                            fieldState={fieldState}
                            label={messages["campaign.time"] as string}
                            placeholder={messages["campaign.time"] as string}
                          />
                        )}
                      />
                      <Controller
                        name="start_date"
                        rules={{ required: "Ngày bắt đầu không được để trống" }}
                        control={control}
                        render={({ field, fieldState }) => (
                          <UIInput
                            field={{ ...field, type: "date" }}
                            fieldState={fieldState}
                            label={messages["campaign.start"] as string}
                            placeholder={messages["campaign.start"] as string}
                          />
                        )}
                      />
                      <Controller
                        name="end_date"
                        rules={{
                          required: "Ngày kết thúc không được để trống"
                        }}
                        control={control}
                        render={({ field, fieldState }) => (
                          <UIInput
                            field={{ ...field, type: "date" }}
                            fieldState={fieldState}
                            label={messages["campaign.end"] as string}
                            placeholder={messages["campaign.end"] as string}
                          />
                        )}
                      />
                      <Controller
                        name="sub_categories"
                        rules={{ required: "Thương hiệu không được để trống" }}
                        control={control}
                        render={({ field, fieldState }) => (
                          <UISelect
                            fieldState={fieldState}
                            name="sub_categories"
                            options={subCategories.value.map((item) => ({
                              value: item.id,
                              label: item.name
                            }))}
                            label={messages["common.subCategory"] as string}
                            multiple
                            {...field}
                          />
                        )}
                      />
                      <Controller
                        name="trainingId"
                        control={control}
                        render={({ field, fieldState }) => (
                          <SelectionSearch
                            fieldState={fieldState}
                            label={messages["campaign.training"].toString()}
                            placeholder={"Chọn khóa đào tạo"}
                            options={training.map((item) => ({
                              value: item.id,
                              title: item.name
                            }))}
                            field={field}
                            onClick={({ value }) => {
                              field.onChange(value);
                            }}
                          />
                        )}
                      />
                      <Controller
                        name="surveyId"
                        rules={{
                          required: "Thông tin khảo sát không được để trống"
                        }}
                        control={control}
                        render={({ field, fieldState }) => (
                          <SelectionSearch
                            fieldState={fieldState}
                            label={messages["campaign.survey"].toString()}
                            placeholder="Chọn thông tin khảo sát"
                            options={survey.map((item) => ({
                              value: item.id,
                              title: item.name
                            }))}
                            field={field}
                            onClick={({ value }) => {
                              field.onChange(value);
                            }}
                          />
                        )}
                      />

                      <Controller
                        name="point_amount"
                        control={control}
                        render={({ field, fieldState }) => (
                          <UIInput
                            isNumber
                            field={field}
                            fieldState={fieldState}
                            label={messages["campaign.point"] as string}
                            placeholder={messages["campaign.point"] as string}
                          />
                        )}
                      />
                      <Controller
                        name="scheduled_at"
                        rules={{ required: "" }}
                        control={control}
                        render={({ field, fieldState }) => (
                          <UIInput
                            field={{
                              ...field,
                              type: "datetime-local",
                              max: `${getValues("start_date")}T${getValues("time")}`
                            }}
                            fieldState={fieldState}
                            label={
                              messages["campaign.notificationTime"] as string
                            }
                            placeholder={
                              messages["campaign.notificationTime"] as string
                            }
                          />
                        )}
                      />
                      <Controller
                        name="status"
                        rules={{
                          required: "Trạng thái không được để trống"
                        }}
                        control={control}
                        render={({ field, fieldState }) => (
                          <UISelect
                            fieldState={fieldState}
                            name="status"
                            options={[
                              {
                                value: Status.active,
                                label: mapStatus[Status.active].text
                              },
                              {
                                value: Status.inactive,
                                label: mapStatus[Status.inactive].text
                              }
                            ]}
                            label={messages["common.status"].toString()}
                            renderValue={(value) =>
                              mapStatus[value as Status].text
                            }
                            {...field}
                          />
                        )}
                      />
                    </Box>
                    <Label sx={{ mt: 3 }}>
                      <IntlMessages id="campaign.campaignSurveyContent" />
                    </Label>
                    <Controller
                      name="content"
                      control={control}
                      render={({ field }) => (
                        <Box
                          id="joditEditor"
                          sx={{
                            width: "100%"
                          }}
                        >
                          <JoditEditor
                            ref={editor}
                            config={joditConfig}
                            {...field}
                          />
                        </Box>
                      )}
                    />
                  </Card>
                </Slide>
              </Box>
            </FormContainer>
          )}

          {activeTab === CampaignTab.Statistics &&
            (selectedProd?.id ? (
              <CampaignStatisticsTab campaignId={selectedProd.id} />
            ) : (
              <Card sx={{ padding: 3 }}>
                <Typography>Không tìm thấy ID chiến dịch</Typography>
              </Card>
            ))}
        </>
      )}
    </Box>
  );
};

export default AddEditCampaign;
