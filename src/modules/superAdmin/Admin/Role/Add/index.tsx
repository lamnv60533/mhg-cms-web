import AppLoader from "@crema/components/AppLoader";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import TableHeader from "@crema/components/AppTable/TableHeader.tsx";
import { Fonts } from "@crema/constants/AppEnums.ts";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { useRoleAdd } from "@crema/hooks/superAdmin/useRoleAdd.ts";
import ButtonRound from "@csm/components/Button/ButtonRound.tsx";
import { CSMSwitch } from "@csm/components/CSMSwitch";
import SearchBar from "@csm/components/SearchBar";
import { ScreenNameMap } from "@csm/constants/AppEnums.ts";
import UIInput from "@csm/form-components/UIInput";
import { Stack, TableCell, TableHead, Typography, styled } from "@mui/material";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import { isEmpty } from "lodash";
import React, { useEffect, useState } from "react";
import { Controller, FormProvider, useFieldArray } from "react-hook-form";
import { useIntl } from "react-intl";

const StyledTableCell = styled(TableCell)(() => ({
  fontSize: 14,
  padding: 8,

  "&:first-of-type": {
    paddingLeft: 20
  },
  "&:last-of-type": {
    paddingRight: 20
  }
}));

const label = { inputProps: { "aria-label": "Switch " } };

const AddRole = ({ isEdit }: { isEdit: boolean }) => {
  const { messages } = useIntl();
  const { methods, loading, handleSearch, handleBack, onSubmit } =
    useRoleAdd(isEdit);

  const { fields } = useFieldArray({
    control: methods.control,
    name: "role_list"
  });
  const roleList = methods.getValues("role_list");

  const [selectAll, setSelectAll] = useState(false);

  const handleSelectAll = () => {
    fields.forEach((field, index) => {
      methods.setValue(`role_list.${index}.permission.read`, !selectAll);
      methods.setValue(`role_list.${index}.permission.write`, !selectAll);
      methods.setValue(`role_list.${index}.permission.export`, !selectAll);
      methods.setValue(`role_list.${index}.permission.delete`, !selectAll);
    });
    setSelectAll(!selectAll);
  };

  useEffect(() => {
    const allChecked = roleList.every((field) => {
      return (
        field.permission.read &&
        field.permission.write &&
        field.permission.export &&
        field.permission.delete
      );
    });

    setSelectAll(allChecked);
  }, [JSON.stringify(roleList)]);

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
            id={`sidebar.admin.${isEdit ? "editRole" : "addRole"}`}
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
      <Box bgcolor="var(--bg-color5)">
        <AppsHeader>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              width: 1
            }}
          >
            <SearchBar
              overlap={false}
              onChange={(
                e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
              ) => handleSearch(e.target.value)}
              placeholder={messages["common.search"] as string}
            />
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                ml: "auto"
              }}
            ></Box>
          </Box>
        </AppsHeader>

        <AppsContent
          sx={{
            paddingTop: 2.5,
            paddingBottom: 2.5
          }}
        >
          {loading.value ? (
            <Box
              sx={{
                flexDirection: "row",
                minHeight: "450px",
                height: "100%",
                flex: 1,
                display: "flex",
                p: 5,
                justifyContent: "center",
                alignItems: "center",
                borderColor: "transparent",
                borderRadius: "4px",
                textAlign: "center"
              }}
            >
              <AppLoader />
            </Box>
          ) : (
            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(onSubmit)}>
                <Stack flexDirection="row" gap={3} padding="10px">
                  <Controller
                    name="name"
                    control={methods.control}
                    rules={{
                      required: `${messages["table.roleList.roleName"] as string} ${messages["superAdmin.user.add.required"] as string}`
                    }}
                    render={({ field, fieldState }) => (
                      <UIInput
                        field={field}
                        flex={1}
                        fieldState={fieldState}
                        isAsterisk
                        label={messages["table.roleList.roleName"].toString()}
                        placeholder={messages[
                          "table.roleList.roleName"
                        ].toString()}
                      />
                    )}
                  />
                  <Controller
                    name="description"
                    control={methods.control}
                    render={({ field, fieldState }) => (
                      <UIInput
                        field={field}
                        flex={1}
                        fieldState={fieldState}
                        label={messages[
                          "table.roleList.roleDescription"
                        ].toString()}
                        placeholder={messages[
                          "table.roleList.roleDescription"
                        ].toString()}
                      />
                    )}
                  />
                </Stack>
                <Box
                  display="flex"
                  justifyContent="flex-end"
                  fontSize={{ sm: "14px" }}
                  paddingRight={20}
                  padding={5}
                >
                  <Typography marginRight={2}>
                    {messages["common.selectAll"] as string}
                  </Typography>
                  <CSMSwitch
                    {...label}
                    checked={selectAll}
                    onChange={handleSelectAll}
                  />
                </Box>
                <Table sx={{ width: "100%" }} stickyHeader className="table">
                  <TableHead>
                    <TableHeader>
                      <TableCell>
                        <Box display="flex" justifyContent="space-between">
                          <IntlMessages id="table.screenDataList.name" />
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box display="flex" justifyContent="space-between">
                          <IntlMessages id="table.screenDataList.view" />
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box display="flex" justifyContent="space-between">
                          <IntlMessages id="table.screenDataList.edit" />
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box display="flex" justifyContent="space-between">
                          <IntlMessages id="table.screenDataList.export" />
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box display="flex" justifyContent="space-between">
                          <IntlMessages id="table.screenDataList.delete" />
                        </Box>
                      </TableCell>
                    </TableHeader>
                  </TableHead>
                  <TableBody>
                    {fields.map((field, index) => (
                      <TableRow key={field.id}>
                        <Controller
                          name={`role_list.${index}.path`}
                          control={methods.control}
                          render={({ field }) => (
                            <StyledTableCell>
                              <Box
                                display="flex"
                                justifyContent="space-between"
                                fontSize={{ sm: "14px" }}
                              >
                                {isEmpty(ScreenNameMap[field.value]) ? (
                                  field.value
                                ) : (
                                  <IntlMessages
                                    id={ScreenNameMap[field.value]}
                                  />
                                )}
                              </Box>
                            </StyledTableCell>
                          )}
                        />

                        <Controller
                          name={`role_list.${index}.permission.read`}
                          control={methods.control}
                          render={({ field }) => (
                            <StyledTableCell>
                              <Box
                                display="flex"
                                justifyContent="space-between"
                                fontSize={{ sm: "14px" }}
                              >
                                <CSMSwitch
                                  {...label}
                                  {...field}
                                  checked={field.value}
                                />
                              </Box>
                            </StyledTableCell>
                          )}
                        />
                        <Controller
                          name={`role_list.${index}.permission.write`}
                          control={methods.control}
                          render={({ field }) => (
                            <StyledTableCell>
                              <Box
                                display="flex"
                                justifyContent="space-between"
                                fontSize={{ sm: "14px" }}
                              >
                                <CSMSwitch
                                  {...label}
                                  {...field}
                                  checked={field.value}
                                />
                              </Box>
                            </StyledTableCell>
                          )}
                        />
                        <Controller
                          name={`role_list.${index}.permission.export`}
                          control={methods.control}
                          render={({ field }) => (
                            <StyledTableCell>
                              <Box
                                display="flex"
                                justifyContent="space-between"
                                fontSize={{ sm: "14px" }}
                              >
                                <CSMSwitch
                                  {...label}
                                  {...field}
                                  checked={field.value}
                                />
                              </Box>
                            </StyledTableCell>
                          )}
                        />
                        <Controller
                          name={`role_list.${index}.permission.delete`}
                          control={methods.control}
                          render={({ field }) => (
                            <StyledTableCell>
                              <Box
                                display="flex"
                                justifyContent="space-between"
                                fontSize={{ sm: "14px" }}
                              >
                                <CSMSwitch
                                  {...label}
                                  {...field}
                                  checked={field.value}
                                />
                              </Box>
                            </StyledTableCell>
                          )}
                        />
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </form>
            </FormProvider>
          )}
        </AppsContent>
      </Box>
    </Box>
  );
};

export default AddRole;
