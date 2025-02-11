import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { useAddEditBanner } from "@crema/hooks/banner/useAddEditBanner.ts";
import { subCategories } from "@crema/hooks/useInit";
import ButtonRound from "@csm/components/Button/ButtonRound.tsx";
import UIDatePicker from "@csm/components/DatePicker";
import { Status, mapStatus } from "@csm/constants/AppEnums.ts";
import ImageUpload from "@csm/containers/admin/ImageUpload.tsx";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { BannerType } from "@csm/types/UserApp.ts";
import { Box, Modal, Stack } from "@mui/material";
import { Signal } from "@preact/signals-react";
import { isEmpty } from "lodash";
import { Controller, FormProvider } from "react-hook-form";
import { useIntl } from "react-intl";
import uploadIcon from "/assets/images/Image.svg";

const AddEditBanner = ({
  isOpen,
  getData,
  item
}: {
  isOpen: Signal<boolean>;
  getData: () => void;
  item: Signal<BannerType>;
}) => {
  const { methods, handleClose, onSubmit, handleFileChanged } =
    useAddEditBanner(isOpen, getData, item);
  const { messages } = useIntl();

  return (
    <Modal
      open={isOpen.value}
      onClose={handleClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 472,
          maxHeight: "80vh",
          height: "100%",
          overflowY: "auto",
          bgcolor: "background.paper",
          boxShadow: 24,
          borderRadius: "10px"
        }}
      >
        <Box
          p="16px 24px"
          fontSize="16px"
          fontWeight="medium"
          borderBottom="1px solid var(--border-color1)"
        >
          <IntlMessages id="banner.add.imageHeader" />
        </Box>
        <Box height="calc(100% - 55px)">
          <FormProvider {...methods}>
            <form
              onSubmit={methods.handleSubmit(onSubmit)}
              style={{ height: "100%" }}
            >
              <Stack
                flexDirection="column"
                gap={4}
                p="15px 24px"
                overflow="auto"
              >
                <Controller
                  name="name"
                  control={methods.control}
                  rules={{
                    required: `${messages["banner.add.fileName"] as string} ${messages["superAdmin.user.add.required"] as string}`
                  }}
                  render={({ field, fieldState }) => (
                    <UIInput
                      isAsterisk={true}
                      field={field}
                      fieldState={fieldState}
                      label={`${messages["banner.add.fileName"].toString()} `}
                      placeholder={messages["banner.add.fileName"].toString()}
                    />
                  )}
                />
                <Controller
                  name="screen_name"
                  rules={{
                    required: `${messages["banner.add.screenName"] as string} ${messages["superAdmin.user.add.required"] as string}`
                  }}
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <UISelect
                      fieldState={fieldState}
                      name="screen_name"
                      options={[
                        {
                          value: "home",
                          label: messages["banner.home"].toString()
                        },
                        {
                          value: "training",
                          label: messages["banner.training"].toString()
                        }
                      ]}
                      label={`${messages["banner.add.screenName"].toString()} `}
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
                  name="link_url"
                  control={methods.control}
                  render={({ field, fieldState }) => (
                    <UIInput
                      field={field}
                      fieldState={fieldState}
                      label={`${messages["banner.add.URL"].toString()} `}
                      placeholder="https://"
                    />
                  )}
                />
                <Controller
                  name="start_date"
                  control={methods.control}
                  render={({ field }) => (
                    <Stack>
                      <IntlMessages id="banner.add.startDate" />
                      <UIDatePicker field={field} value={field.value} />
                    </Stack>
                  )}
                />
                <Controller
                  name="end_date"
                  control={methods.control}
                  render={({ field }) => (
                    <Stack>
                      <IntlMessages id="banner.add.endDate" />
                      <UIDatePicker field={field} value={field.value} />
                    </Stack>
                  )}
                />
                <Controller
                  name="status"
                  control={methods.control}
                  rules={{
                    required: `${messages["superAdmin.user.add.status"] as string} ${messages["superAdmin.user.add.required"] as string}`
                  }}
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
                      renderValue={(value) => mapStatus[value as Status]?.text}
                    />
                  )}
                />
                <Controller
                  name="image_url"
                  control={methods.control}
                  rules={{
                    required: `${messages["notify.image"] as string} ${messages["superAdmin.user.add.required"] as string}`
                  }}
                  render={({ field, fieldState }) => {
                    return (
                      <>
                        <ImageUpload
                          width="100%"
                          defaultSrc={
                            isEmpty(field.value)
                              ? uploadIcon
                              : methods.getValues().image_url
                          }
                          isCrop
                          onChanged={(file: Blob) => {
                            handleFileChanged(file);
                            field.onChange(URL.createObjectURL(file));
                          }}
                        />
                        {fieldState.error?.ref?.name === "image_url" && (
                          <span
                            style={{
                              fontSize: "12px",
                              color: "red"
                            }}
                          >
                            {fieldState.error?.message}
                          </span>
                        )}
                      </>
                    );
                  }}
                />
              </Stack>

              <Box
                display={"flex"}
                gap={2}
                justifyContent="space-between"
                p="15px 24px"
              >
                <ButtonRound customVariant="secondary" onClick={handleClose}>
                  <IntlMessages id="common.cancel" />
                </ButtonRound>
                <ButtonRound
                  onClick={methods.handleSubmit(onSubmit)}
                  customVariant="primary"
                >
                  <IntlMessages id="common.save" />
                </ButtonRound>
              </Box>
            </form>
          </FormProvider>
        </Box>
      </Box>
    </Modal>
  );
};

export default AddEditBanner;
