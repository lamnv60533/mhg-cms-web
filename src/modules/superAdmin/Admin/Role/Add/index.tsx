import AppLoader from "@crema/components/AppLoader";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppSearchBar from "@crema/components/AppSearchBar";
import TableHeader from "@crema/components/AppTable/TableHeader.tsx";
import { Fonts } from "@crema/constants/AppEnums.ts";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { useRoleAdd } from "@crema/hooks/superAdmin/useRoleAdd.ts";
import ButtonRound from "@csm/components/Button/ButtonRound.tsx";
import { CSMSwitch } from "@csm/components/CSMSwitch";
import { ScreenNameMap } from "@csm/constants/AppEnums.ts";
import UIInput from "@csm/form-components/UIInput";
import { TableCell, TableHead, styled } from "@mui/material";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import React from "react";
import { Controller, useFieldArray } from "react-hook-form";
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
  const { matches, methods, loading, handleSearch, handleBack, onSubmit } =
    useRoleAdd(isEdit);

  const { fields } = useFieldArray({
    control: methods.control,
    name: "dashboard"
  });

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
              width: 1,
              paddingLeft: matches ? "30px" : "0"
            }}
          >
            <AppSearchBar
              overlap={false}
              onChange={(
                e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
              ) => handleSearch(e.target.value)}
              placeholder={messages["common.searchHere"] as string}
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
                      <IntlMessages id="table.roleList.roleName" />
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" justifyContent="space-between">
                      <IntlMessages id="table.roleList.roleDescription" />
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
                </TableHeader>
              </TableHead>
              <TableBody>
                {fields.map((field, index) => (
                  <TableRow key={field.id}>
                    <Controller
                      name={`dashboard.${index}.path`}
                      control={methods.control}
                      render={({ field }) => (
                        <StyledTableCell>
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            fontSize={{ sm: "14px" }}
                          >
                            <IntlMessages id={ScreenNameMap[field.value]} />
                          </Box>
                        </StyledTableCell>
                      )}
                    />
                    <Controller
                      name={`dashboard.${index}.name`}
                      control={methods.control}
                      rules={{
                        required: `${messages["table.roleList.roleName"] as string} ${messages["superAdmin.user.add.required"] as string}`
                      }}
                      render={({ field, fieldState }) => (
                        <StyledTableCell>
                          <UIInput
                            field={field}
                            fieldState={fieldState}
                            label=""
                            placeholder={
                              messages["table.roleList.roleName"] as string
                            }
                          />
                        </StyledTableCell>
                      )}
                    />

                    <Controller
                      name={`dashboard.${index}.permission.write`}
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
                      name={`dashboard.${index}.permission.export`}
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
          )}
        </AppsContent>
      </Box>
    </Box>
  );
};

export default AddRole;
