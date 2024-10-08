import React, { useCallback, useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { Hidden, Stack } from "@mui/material";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import Container from "@csm/components/Container";
import { UserDataType } from "@csm/types/admin/UserApp.ts";
import ListingTable from "@csm/components/ListingTable";
import { ListingTableData } from "@csm/constants/AppInterfaces.ts";
import { adminStatus } from "@crema/constants/AppEnums.ts";
import AdminHeader from "@csm/components/AdminHeader";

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

  const tableData = useCallback((data?: UserDataType) => {
    return [
      {
        title: "seniorAdmin.user.tableHeader.fullName",
        tableCellProps: {
          component: "th",
          scope: "row",
        },
        content: (
          <Box
            sx={{
              color: "primary.main",
              borderBottom: (theme) =>
                `1px solid ${theme.palette.primary.main}`,
              display: "inline-block",
            }}
          >
            {data?.fullName}
          </Box>
        ),
      },
      {
        title: "seniorAdmin.user.tableHeader.userName",
        content: data?.userName,
      },
      {
        title: "seniorAdmin.user.tableHeader.email",
        content: data?.email,
      },
      {
        title: "seniorAdmin.user.tableHeader.phoneNumber",
        content: data?.phoneNumber,
      },
      {
        title: "seniorAdmin.user.tableHeader.birthDay",
        content: data?.birthDay,
      },
      {
        title: "seniorAdmin.user.tableHeader.role",
        content: data?.role,
      },
      {
        title: "seniorAdmin.user.tableHeader.status",
        content: (
          <Stack
            alignItems="center"
            justifyContent="center"
            sx={{
              borderRadius: "10px",
              width: "140px",
              height: "40px",
              backgroundColor:
                data?.status === adminStatus.running
                  ? "var(--bg-color)"
                  : "var(--bg-color2)",
              color:
                data?.status === adminStatus.running
                  ? "var(--text-color)"
                  : "var(--text-color2)",
            }}
          >
            {data?.status}
          </Stack>
        ),
      },
      {
        title: "seniorAdmin.user.tableHeader.creator",
        content: data?.creator,
      },
      {
        title: "seniorAdmin.user.tableHeader.creationDate",
        content: data?.creationDate,
      },
    ] as ListingTableData[];
  }, []);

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
        <ListingTable data={users} tableConfig={tableData} isOrder />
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
