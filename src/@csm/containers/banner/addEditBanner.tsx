import { Box, Modal, Stack } from "@mui/material";
import { Signal } from "@preact/signals-react";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { FormProvider, Controller } from "react-hook-form";
import { Status, mapStatus } from "@csm/constants/AppEnums.ts";
import UIInput from "@csm/form-components/UIInput";
import { useIntl } from "react-intl";
import UISelect from "@csm/form-components/UISelect";
import React from "react";
import { useAddEditBanner } from "@crema/hooks/banner/useAddEditBanner.ts";
import ImageUpload from "@csm/containers/admin/ImageUpload.tsx";
import uploadIcon from "/assets/images/Image.svg";
import ButtonRound from "@csm/components/Button/ButtonRound.tsx";
import UIDatePicker from "@csm/components/DatePicker";
import { SubCategorySelect } from "@csm/components/SubCategorySelect";

const AddEditBanner = ({ isOpen }: { isOpen: Signal<boolean> }) => {
  const {
    methods,
    selectedSubCategories,
    subCategories,
    onSubmit,
    handleFileChanged
  } = useAddEditBanner(isOpen);
  const { messages } = useIntl();

  return (
    <Modal
      open={isOpen.value}
      onClose={() => (isOpen.value = false)}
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
        <Box p="24px">
          <FormProvider {...methods}>
            <form
              onSubmit={methods.handleSubmit(onSubmit)}
              style={{ display: "flex", flexDirection: "column", gap: 15 }}
            >
              <Controller
                name="name"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <UIInput
                    field={field}
                    fieldState={fieldState}
                    label={`${messages["banner.add.fileName"].toString()} `}
                    placeholder={messages["banner.add.fileName"].toString()}
                  />
                )}
              />
              <Controller
                name="screen_name"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <UIInput
                    field={field}
                    fieldState={fieldState}
                    label={`${messages["banner.add.screenName"].toString()} `}
                    placeholder={messages["banner.add.screenName"].toString()}
                  />
                )}
              />
              <Controller
                name="sub_categories"
                control={methods.control}
                render={({ field }) => (
                  <Stack gap="8px">
                    <IntlMessages id="table.productList.subCategory" />
                    <SubCategorySelect
                      options={subCategories.value}
                      value={selectedSubCategories}
                      onChanged={field.onChange}
                    />
                  </Stack>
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
              <ImageUpload
                width="100%"
                defaultSrc={uploadIcon}
                isCrop
                aspectRatio={16 / 9}
                onChanged={handleFileChanged}
              />
              <Box display={"flex"} gap={2} justifyContent="space-between">
                <ButtonRound
                  customVariant="secondary"
                  onClick={() => (isOpen.value = false)}
                >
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
