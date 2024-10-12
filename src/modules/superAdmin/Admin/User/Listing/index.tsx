import React from "react";
import { useIntl } from "react-intl";
import { Hidden, Stack } from "@mui/material";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import Container from "@csm/components/Container";
import { adminStatus } from "@crema/constants/AppEnums.ts";
import AdminHeader from "@csm/components/AdminHeader";
import CoreTable from "@csm/components/Table/CoreTable.tsx";
import { useUserList } from "@crema/hooks/superAdmin/useUserList.ts";

const Users = () => {
  const { messages } = useIntl();
  const { users, userCount, page, onPageChange, onSearchCustomer } =
    useUserList();

  return (
    <Container
      title={messages["sidebar.admin.users"] as string}
      titleStyle={{
        fontSize: 20,
      }}
    >
      <AdminHeader
        page={page}
        pageCount={userCount}
        handlePageChange={onPageChange}
        handleSearch={onSearchCustomer}
      />

      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5,
        }}
      >
        <CoreTable
          tableName="userList"
          tableData={users}
          isOrderAction
          defaultValue={{
            fullName: "",
            userName: "",
            email: "",
            phoneNumber: "",
            birthDay: "",
            role: "",
            status: "",
            creator: "",
            creationDate: "",
          }}
          customColumns={{
            fullName: {
              cell: (info) => (
                <Box
                  sx={{
                    color: "primary.main",
                    borderBottom: (theme) =>
                      `1px solid ${theme.palette.primary.main}`,
                    display: "inline-block",
                  }}
                >
                  {info.getValue()}
                </Box>
              ), // Capitalize first letter of the column name
              enableSorting: false,
            },
            status: {
              cell: (info) => (
                <Stack
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    borderRadius: "10px",
                    width: "140px",
                    height: "40px",
                    backgroundColor:
                      info.getValue() === adminStatus.running
                        ? "var(--bg-color)"
                        : "var(--bg-color2)",
                    color:
                      info.getValue() === adminStatus.running
                        ? "var(--text-color)"
                        : "var(--text-color2)",
                  }}
                >
                  {info.getValue()}
                </Stack>
              ),
            },
          }}
        />
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={userCount}
          page={page}
          onPageChange={onPageChange}
        />
      </Hidden>
    </Container>
  );
};

export default Users;
