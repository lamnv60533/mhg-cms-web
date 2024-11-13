import { Box, Modal, Checkbox, ListSubheader, Stack } from "@mui/material";
import { Signal } from "@preact/signals-react";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { FormProvider, Controller } from "react-hook-form";
import { Status, mapStatus } from "@csm/constants/AppEnums.ts";
import { CategoryAssign } from "@csm/constants/AppInterfaces.ts";
import UIInput from "@csm/form-components/UIInput";
import { useIntl } from "react-intl";
import UISelect from "@csm/form-components/UISelect";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import {
  ExpandMore,
  ExpandLess,
  CheckBoxOutlineBlank,
  CheckBox
} from "@mui/icons-material";
import React from "react";
import { useAddEditBanner } from "@crema/hooks/banner/useAddEditBanner.ts";
import ImageUpload from "@csm/containers/admin/ImageUpload.tsx";
import uploadIcon from "/assets/images/Image.svg";
import ButtonRound from "@csm/components/Button/ButtonRound.tsx";
import UIDatePicker from "@csm/components/DatePicker";

const AddEditBanner = ({ isOpen }: { isOpen: Signal<boolean> }) => {
  const {
    methods,
    collapsedGroups,
    selectedSubCategories,
    subCategories,
    onSubmit,
    handleToggleGroup,
    isGroupSelected,
    handleSelectAll,
    handleFileChanged
  } = useAddEditBanner();
  const { messages } = useIntl();
  const icon = <CheckBoxOutlineBlank fontSize="small" />;
  const checkedIcon = <CheckBox fontSize="small" />;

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
                    <Autocomplete
                      {...field}
                      multiple
                      options={subCategories.value}
                      disableCloseOnSelect
                      getOptionLabel={(option) => option.label}
                      groupBy={(option) => option.group}
                      isOptionEqualToValue={(option, value) =>
                        option?.value === value?.value
                      }
                      value={selectedSubCategories}
                      onChange={(_, newValue) => {
                        field.onChange(newValue);
                      }}
                      ListboxProps={{
                        style: {
                          maxHeight: 200,
                          overflow: "auto",
                          padding: "0"
                        }
                      }}
                      renderOption={(props, option, { selected }) => {
                        const { key, ...rest } = props;
                        return (
                          <li
                            {...rest}
                            key={`label${option.value}`}
                            style={{ paddingLeft: "70px", cursor: "pointer" }}
                          >
                            <Checkbox
                              icon={icon}
                              checkedIcon={checkedIcon}
                              style={{ marginRight: 8 }}
                              value={option.value}
                              checked={selected}
                            />
                            {option.label}
                          </li>
                        );
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          variant="outlined"
                          placeholder={
                            messages[
                              "superAdmin.user.addRole.placeholder"
                            ] as string
                          }
                        />
                      )}
                      renderGroup={(params) => {
                        const { group, children } = params;
                        const isCollapsed =
                          collapsedGroups.value[group] || false;
                        const groupOptions: CategoryAssign[] =
                          subCategories.value.filter(
                            (option) => option.group === group
                          );

                        return [
                          <ListSubheader
                            key={`header-${group}`}
                            onClick={() => {
                              handleToggleGroup(group);
                            }}
                            style={{
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              fontWeight: "bold"
                            }}
                          >
                            {isCollapsed ? (
                              <ExpandMore
                                style={{ marginRight: 8 }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleGroup(group);
                                }}
                              />
                            ) : (
                              <ExpandLess
                                style={{ marginRight: 8 }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleGroup(group);
                                }}
                              />
                            )}
                            <Checkbox
                              checked={isGroupSelected(groupOptions)}
                              indeterminate={
                                !isGroupSelected(groupOptions) &&
                                groupOptions?.filter((option) =>
                                  selectedSubCategories?.some(
                                    (item) => item.value === option.value
                                  )
                                )?.length > 0
                              }
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectAll(groupOptions, field);
                              }}
                              style={{ marginRight: 8 }}
                            />
                            {group}
                          </ListSubheader>,
                          !isCollapsed && children
                        ];
                      }}
                    />
                  </Stack>
                )}
              />
              <Controller
                name="url"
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
