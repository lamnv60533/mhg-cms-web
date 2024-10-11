import React, { useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { Hidden, Stack } from "@mui/material";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import Container from "@csm/components/Container";
import { UserDataType } from "@csm/types/admin/UserApp.ts";
import { adminStatus } from "@crema/constants/AppEnums.ts";
import AdminHeader from "@csm/components/AdminHeader";
import CoreTable from "@csm/components/Table/CoreTable.tsx";

type UserType = {
  userCount: number;
  users: UserDataType[];
};
const Users = () => {
  const { messages } = useIntl();
  const [
    {
      apiData: { users, userCount },
    },
    { setQueryParams },
  ] = useGetDataApi<UserType>(
    "/api/admin/users",
    {
      users: [],
      userCount: 0,
    } as UserType,
    {},
    false,
  );
  const [page, setPage] = useState(0);
  const [search, setSearchQuery] = useState("");

  const onPageChange = (event: any, value: number) => {
    setPage(value);
  };

  useEffect(() => {
    setQueryParams({ search, page });
  }, [search, page]);

  const onSearchCustomer = (e: any) => {
    setSearchQuery(e.target.value);
    console.log("onSearchCustomer: ", e.target.value);
    setPage(0);
  };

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
