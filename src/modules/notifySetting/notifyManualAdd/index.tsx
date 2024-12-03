import AppGridContainer from "@crema/components/AppGridContainer";
import { Fonts } from "@crema/constants/AppEnums.ts";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { useNotifyManualAdd } from "@crema/hooks/notifySetting/useNotifyManualAdd.ts";
import { subCategories } from "@crema/hooks/useInit";
import ButtonRound from "@csm/components/Button/ButtonRound.tsx";
import UIDatePicker from "@csm/components/DatePicker";
import {
  mapStatus,
  NotificationType,
  Status
} from "@csm/constants/AppEnums.ts";
import ImageUpload from "@csm/containers/admin/ImageUpload.tsx";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { Box, Checkbox, Stack } from "@mui/material";
import FormControlLabel from "@mui/material/FormControlLabel";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import { TimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { Controller, FormProvider, useFieldArray } from "react-hook-form";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { useIntl } from "react-intl";
import uploadIcon from "/assets/images/Image.svg";
import UITextArea from "@csm/form-components/UITextArea";

const NotifyManualAdd = () => {
  const {
    methods,
    provinces,
    districts,
    wards,
    imageFile,
    campaignData,
    notificationType,
    campaignId,
    item,
    handleBack,
    onSubmit
  } = useNotifyManualAdd();
  const { fields, append, remove } = useFieldArray({
    control: methods.control,
    name: "scheduleSendNotify"
  });
  const { messages } = useIntl();
  const title = methods.watch("title");
  const summaryContent = methods.watch("summaryContent");
  const imageIcon = methods.watch("imageIcon");
  const isStartNow = methods.watch("is_start_now");

  return (
    <Box>
      <Box display={"flex"} justifyContent={"space-between"} mb={9}>
        <Box
          component="h2"
          sx={{
            color: "var(--text-color5)",
            mb: { xs: 4, sm: 4, xl: 6 },
            fontSize: 20,
            fontWeight: Fonts.BOLD
          }}
        >
          <IntlMessages
            id={item ? "notify.manual.edit" : "notify.manual.addNew"}
            onBack={handleBack}
          />
        </Box>
        <Box display={"flex"} gap={2}>
          <ButtonRound onClick={handleBack} customVariant="secondary">
            <IntlMessages id="common.cancel" />
          </ButtonRound>
          <ButtonRound
            onClick={methods.handleSubmit(onSubmit)}
            customVariant="primary"
          >
            <IntlMessages id="common.save" />
          </ButtonRound>
        </Box>
      </Box>
      <AppGridContainer
        flexDirection="row"
        marginTop="36px"
        marginLeft="0"
        width="100%"
        justifyContent="space-between"
      >
        <Grid
          item
          xs={12}
          md={7.8}
          bgcolor="var(--bg-color5)"
          borderRadius="16px"
          sx={{
            paddingLeft: "0 !important"
          }}
        >
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)}>
              <Stack
                width="100%"
                flexDirection="row"
                gap={5}
                sx={{ p: "32px 20px", flexFlow: "wrap" }}
              >
                <Stack
                  minWidth={"50%"}
                  maxWidth="calc(100% - 500px)"
                  spacing="20px"
                  flex={1}
                >
                  <Controller
                    name="title"
                    rules={{
                      required: `${messages["notify.title"] as string} ${messages["superAdmin.user.add.required"] as string}`
                    }}
                    control={methods.control}
                    render={({ field, fieldState }) => (
                      <UIInput
                        field={field}
                        fieldState={fieldState}
                        isAsterisk
                        label={`${messages["notify.title"]}`}
                        placeholder={messages["notify.title"] as string}
                      />
                    )}
                  />
                  <Controller
                    name="destination_url"
                    control={methods.control}
                    render={({ field, fieldState }) => (
                      <UIInput
                        field={{
                          ...field,
                          readOnly: !!campaignId,
                          sx: {
                            backgroundColor: campaignId
                              ? "rgba(239, 239, 239, 0.3)"
                              : "initial"
                          }
                        }}
                        fieldState={fieldState}
                        label={`${messages["banner.add.URL"] as string} `}
                        placeholder={messages["banner.add.URL"] as string}
                      />
                    )}
                  />
                  <Controller
                    name="type"
                    control={methods.control}
                    rules={{
                      required: `${messages["notify.add.type"] as string} ${messages["superAdmin.user.add.required"] as string}`
                    }}
                    render={({ field, fieldState }) => (
                      <UISelect
                        {...field}
                        onChange={(event) => {
                          methods.setValue("destination_url", "");
                          methods.setValue("campaignId", "");
                          field.onChange(event.target.value);
                        }}
                        fieldState={fieldState}
                        isAsterisk={true}
                        boxProps={{ overflow: "initial" }}
                        options={[
                          {
                            value: NotificationType.SystemEvent,
                            label: "SystemEvent"
                          },
                          {
                            value: NotificationType.CampaignEvent,
                            label: "CampaignEvent"
                          },
                          {
                            value: NotificationType.MarketingEvent,
                            label: "MarketingEvent"
                          }
                        ]}
                        label={`${messages["notify.add.type"].toString()}`}
                      />
                    )}
                  />
                  {notificationType === NotificationType.CampaignEvent && (
                    <Controller
                      name="campaignId"
                      control={methods.control}
                      render={({ field, fieldState }) => (
                        <UISelect
                          {...field}
                          fieldState={fieldState}
                          boxProps={{
                            overflow: "initial",
                            marginTop: "5px !important"
                          }}
                          options={campaignData.value?.map((item) => ({
                            value: item?.id,
                            label: item?.name
                          }))}
                          label=""
                        />
                      )}
                    />
                  )}
                  <Controller
                    name="location.province"
                    control={methods.control}
                    rules={{
                      required: `${messages["notify.areaApply"] as string} ${messages["superAdmin.user.add.required"] as string}`
                    }}
                    render={({ field, fieldState }) => (
                      <UISelect
                        fieldState={fieldState}
                        displayEmpty
                        name="location.province"
                        isAsterisk
                        options={provinces.value?.map((item) => ({
                          value: item.name,
                          label: item.name
                        }))}
                        renderValue={(value: string[]) =>
                          value && value.length
                            ? value.join(", ")
                            : "Chọn Tỉnh/TP"
                        }
                        label={messages["notify.areaApply"] as string}
                        multiple
                        {...field}
                      />
                    )}
                  />
                  <Controller
                    name="location.district"
                    control={methods.control}
                    rules={{
                      required: `Quận/Huyện ${messages["superAdmin.user.add.required"] as string}`
                    }}
                    render={({ field, fieldState }) => (
                      <UISelect
                        fieldState={fieldState}
                        name="location.district"
                        displayEmpty
                        renderValue={(value: string[]) =>
                          value && value.length
                            ? value.join(", ")
                            : "Chọn Quận/Huyện"
                        }
                        options={districts.value?.map((item) => ({
                          value: item.name,
                          label: item.name
                        }))}
                        label={""}
                        multiple
                        {...field}
                      />
                    )}
                  />
                  <Controller
                    name="location.ward"
                    control={methods.control}
                    rules={{
                      required: `Phường/Xã ${messages["superAdmin.user.add.required"] as string}`
                    }}
                    render={({ field, fieldState }) => (
                      <UISelect
                        fieldState={fieldState}
                        name="location.ward"
                        displayEmpty
                        renderValue={(value: string[]) =>
                          value && value.length
                            ? value.join(", ")
                            : "Chọn Phường/Xã"
                        }
                        options={wards.value?.map((item) => ({
                          value: item.name,
                          label: item.name
                        }))}
                        label={""}
                        multiple
                        {...field}
                      />
                    )}
                  />
                  <Controller
                    name="sub_categories"
                    control={methods.control}
                    rules={{
                      required: `${messages["common.subCategory"] as string} ${messages["superAdmin.user.add.required"] as string}`
                    }}
                    render={({ field, fieldState }) => (
                      <UISelect
                        fieldState={fieldState}
                        name="sub_categories"
                        displayEmpty
                        renderValue={(value: number[]) => {
                          const selected = subCategories.value?.filter((item) =>
                            value.includes(item.id)
                          );
                          return selected && selected.length
                            ? selected.map((item) => item.name).join(", ")
                            : "";
                        }}
                        options={subCategories.value?.map((item) => ({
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
                    name="summaryContent"
                    control={methods.control}
                    rules={{
                      required: `${messages["notify.summaryContent"] as string} ${messages["superAdmin.user.add.required"] as string}`
                    }}
                    render={({ field, fieldState }) => (
                      <UITextArea
                        label={messages["notify.summaryContent"].toString()}
                        isAsterisk
                        fieldState={fieldState}
                        field={field}
                        placeholder={messages[
                          "notify.summaryContent"
                        ].toString()}
                      />
                    )}
                  />
                  <Controller
                    name="content"
                    control={methods.control}
                    rules={{
                      required: `${messages["notify.notifyContent"] as string} ${messages["superAdmin.user.add.required"] as string}`
                    }}
                    render={({ field, fieldState }) => (
                      <UITextArea
                        label={messages["notify.notifyContent"].toString()}
                        isAsterisk
                        fieldState={fieldState}
                        field={field}
                        placeholder={messages[
                          "notify.notifyContent"
                        ].toString()}
                      />
                    )}
                  />
                  <Box>
                    <IntlMessages id="notify.image" />
                    <Controller
                      name="imageIcon"
                      control={methods.control}
                      render={({ field }) => (
                        <ImageUpload
                          isCrop
                          defaultSrc={
                            methods.getValues().imageIcon ?? uploadIcon
                          }
                          width="100%"
                          onChanged={(file) => {
                            imageFile.value = file as Blob;
                            field.onChange(URL.createObjectURL(file));
                          }}
                          note={
                            <Box mt="24px" fontSize="14px" width="100%">
                              <b>
                                {messages["superAdmin.user.add.note"] as string}
                              </b>
                              {
                                messages[
                                  "superAdmin.user.add.imageNote"
                                ] as string
                              }
                            </Box>
                          }
                        />
                      )}
                    />
                  </Box>
                  <Controller
                    name="status"
                    control={methods.control}
                    render={({ field, fieldState }) => (
                      <UISelect
                        {...field}
                        fieldState={fieldState}
                        isAsterisk={true}
                        boxProps={{ overflow: "initial" }}
                        options={[
                          {
                            value: Status.active,
                            label: messages["common.active"].toString()
                          },
                          {
                            value: Status.inactive,
                            label: messages["common.inactive"].toString()
                          }
                        ]}
                        label={`${messages["settings.bank.status"].toString()}`}
                        renderValue={(value) => mapStatus[value as Status].text}
                      />
                    )}
                  />
                </Stack>
                <Box flex={1}>
                  <Box
                    borderRadius="10px"
                    border="1px solid var(--border-color2)"
                  >
                    <Box
                      py="9px"
                      px="20px"
                      fontSize="15px"
                      fontWeight="600"
                      borderBottom="1px solid var(--border-color1)"
                    >
                      <IntlMessages id={"notify.scheduleSend"} />
                    </Box>
                    <Box px="20px">
                      <Controller
                        name="is_start_now"
                        control={methods.control}
                        render={({ field }) => {
                          return (
                            <FormControlLabel
                              control={
                                <Checkbox {...field} checked={field.value} />
                              }
                              label={
                                <p>
                                  {messages["notify.add.sendNow"].toString()}
                                </p>
                              }
                            />
                          );
                        }}
                      />
                    </Box>

                    <Stack
                      flexDirection="row"
                      gap="10px"
                      px="20px"
                      pt="10px"
                      pb="20px"
                    >
                      <Stack spacing={5}>
                        {fields.map((field, i) => (
                          <Stack
                            key={field.id}
                            gap="20px"
                            flexDirection="row"
                            sx={{ flexWrap: "wrap" }}
                          >
                            <Controller
                              name={`scheduleSendNotify.${i}.start_date`}
                              control={methods.control}
                              render={({ field }) => (
                                <Stack flex={1} minWidth="130px">
                                  <IntlMessages id={"notify.dateSend"} />

                                  <UIDatePicker
                                    field={field}
                                    value={field.value}
                                    isDisabled={isStartNow}
                                  />
                                </Stack>
                              )}
                            />
                            <Controller
                              name={`scheduleSendNotify.${i}.start_time`}
                              control={methods.control}
                              disabled={isStartNow}
                              render={({ field }) => (
                                <Stack flex={1} minWidth="130px">
                                  <IntlMessages id={"notify.timeSend"} />

                                  <TimePicker
                                    {...field}
                                    minutesStep={15}
                                    slotProps={{
                                      field: {
                                        readOnly: true
                                      }
                                    }}
                                    sx={{
                                      minWidth: "140px",
                                      display: "inline-block",
                                      pt: "6px",
                                      "& div": {
                                        height: "40px"
                                      },
                                      "& fieldset": {
                                        borderColor:
                                          "rgb(229, 231, 232) !important"
                                      }
                                    }}
                                    disabled={isStartNow}
                                    views={["hours", "minutes"]}
                                  />
                                </Stack>
                              )}
                            />
                            <IconButton
                              sx={{
                                p: 0,
                                ":hover": {
                                  backgroundColor: "initial"
                                },
                                alignSelf: "start",
                                marginTop: "32px",
                                color: i ? "red" : "var(--bg-color4)"
                              }}
                              disabled={isStartNow}
                              onClick={() => {
                                if (i) {
                                  remove(i);
                                  return;
                                }
                                append({
                                  start_date: dayjs().toJSON(),
                                  start_time: dayjs().startOf("hours")
                                });
                              }}
                            >
                              {i ? <FaMinus /> : <FaPlus />}
                            </IconButton>
                          </Stack>
                        ))}
                      </Stack>
                    </Stack>
                  </Box>
                </Box>
              </Stack>
            </form>
          </FormProvider>
        </Grid>
        <Grid
          item
          xs={12}
          md={4}
          height="fit-content"
          pb="20px"
          pr="32px"
          bgcolor="var(--bg-color5)"
          borderRadius="16px"
        >
          <Box
            borderBottom="1px solid var(--border-color1)"
            p="20px"
            fontSize="15px"
            fontWeight="600"
          >
            <IntlMessages id="notify.notifyReview" />
          </Box>
          <Stack
            sx={{
              backgroundImage: "url(/assets/images/notifyBg.svg)"
            }}
            mt="20px"
            height="289px"
            alignItems="center"
            justifyContent="center"
            p={2}
          >
            <Stack
              bgcolor="var(--bg-color5)"
              height="fit-content"
              borderRadius="10px"
              py="10px"
              px="21px"
              alignItems="start"
              spacing="20px"
              sx={{
                opacity: 0.8
              }}
            >
              <Stack
                flexDirection="row"
                justifyContent="space-between"
                width="100%"
              >
                <Stack
                  flexDirection="row"
                  gap="7px"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Box
                    width="20px"
                    height="20px"
                    borderRadius="4px"
                    bgcolor="var(--bg-color7)"
                  ></Box>
                  <span>MHAPP</span>
                </Stack>
                <span>Now</span>
              </Stack>
              <p
                style={{
                  fontSize: "15px",
                  fontWeight: "500"
                }}
              >
                {title}
              </p>
              <Stack flexDirection="row" justifyContent="space-between">
                <p>{summaryContent}</p>
                <img
                  src={imageIcon}
                  alt="icon"
                  style={{
                    width: "40px",
                    height: "27px"
                  }}
                />
              </Stack>
            </Stack>
          </Stack>
        </Grid>
      </AppGridContainer>
    </Box>
  );
};

export default NotifyManualAdd;
