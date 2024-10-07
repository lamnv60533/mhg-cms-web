import React, { useCallback, useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { Hidden, Stack, useMediaQuery, useTheme } from "@mui/material";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import AppSearchBar from "@crema/components/AppSearchBar";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import plusIcon from "/assets/images/Plus.svg";
import ExcelFileIcon from "/assets/images/ExcelFile_Icon.svg";
import Container from "@csm/components/Container";
import { UserDataType } from "@csm/types/admin/UserApp.ts";
import { ButtonAdmin } from "@csm/components/Button/ButtonAdmin.tsx";
import ListingTable from "@csm/components/ListingTable";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { ListingTableData } from "@csm/constants/AppInterfaces.ts";
import { adminStatus } from "@crema/constants/AppEnums.ts";

type UserType = {
  userCount: number;
  users: UserDataType[];
};
const Users = () => {
  const { messages } = useIntl();
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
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
                data?.status === adminStatus.running ? "#E9FFDB" : "#FFF0EC",
              color:
                data?.status === adminStatus.running ? "#0A8A30" : "#F35F4C",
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
      title={messages["sidebar.ecommerce.users"] as string}
      titleStyle={{
        fontSize: 20,
      }}
    >
      <AppsHeader>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            width: 1,
            paddingLeft: matches ? "30px" : "0",
          }}
        >
          <AppSearchBar
            overlap={false}
            onChange={onSearchCustomer}
            placeholder={messages["common.searchHere"] as string}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              ml: "auto",
            }}
          >
            <ButtonAdmin
              variant="contained"
              sx={{
                backgroundColor: "#0A8A30",
                "&:hover": {
                  backgroundColor: "#097B2AFF",
                  borderColor: "#097B2AFF",
                },
                ".MuiButton-icon": {
                  marginRight: matches ? "8px" : "0",
                  marginLeft: matches ? "-4px" : "0",
                },
              }}
              startIcon={<img src={ExcelFileIcon} alt={"ExcelFile icon"} />}
            >
              {matches ? (
                <IntlMessages id="seniorAdmin.user.exportExcel" />
              ) : (
                ""
              )}
            </ButtonAdmin>
            <ButtonAdmin
              variant="contained"
              sx={{
                backgroundColor: "#005CE8",
                ".MuiButton-icon": {
                  marginRight: matches ? "8px" : "0",
                  marginLeft: matches ? "-4px" : "0",
                },
              }}
              startIcon={<img src={plusIcon} alt={"plus icon"} />}
            >
              {matches ? <IntlMessages id="seniorAdmin.user.create" /> : ""}
            </ButtonAdmin>
            <Hidden smDown>
              <AppsPagination
                rowsPerPage={10}
                count={userCount}
                page={page}
                onPageChange={onPageChange}
              />
            </Hidden>
          </Box>
        </Box>
      </AppsHeader>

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
