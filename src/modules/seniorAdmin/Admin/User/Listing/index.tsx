import React, { useEffect, useState } from "react";
import AppsContainer from "@crema/components/AppsContainer";
import { useIntl } from "react-intl";
import { Button, Hidden, styled, useMediaQuery, useTheme } from "@mui/material";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import AppSearchBar from "@crema/components/AppSearchBar";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import CustomerTable from "./CustomerTable";
import { Fonts } from "@crema/constants/AppEnums.ts";
import plusIcon from "/assets/images/Plus.svg";
import ExcelFileIcon from "/assets/images/ExcelFile_Icon.svg";
import { UserDataType } from "@crema/types/models/admin/UserApp.ts";

const AdminButton = styled(Button)(({ theme, sx }) => ({
  fontSize: "14px",
  marginRight: "50px",
  borderRadius: "30px",
  height: "40px",
  fontWeight: Fonts.SEMI_BOLD,
  color: "#FFFFFF",
  [theme.breakpoints.down("md")]: {
    fontSize: "10px",
    marginRight: "10px",
  },
  [theme.breakpoints.down("sm")]: {
    marginRight: "5px",
  },
  sx,
}));

type CustomerType = {
  userCount: number;
  users: UserDataType[];
};
const Customers = () => {
  const { messages } = useIntl();
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
  const [
    {
      apiData: { users, userCount },
    },
    { setQueryParams },
  ] = useGetDataApi<CustomerType>(
    "/api/admin/users",
    {
      users: [],
      userCount: 0,
    } as CustomerType,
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
    <AppsContainer
      title={messages["sidebar.ecommerce.users"] as string}
      fullView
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
            <AdminButton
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
              {matches
                ? (messages["seniorAdmin.user.exportExcel"] as string)
                : ""}
            </AdminButton>
            <AdminButton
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
              {matches ? (messages["seniorAdmin.user.create"] as string) : ""}
            </AdminButton>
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
        <CustomerTable users={users} />
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={userCount}
          page={page}
          onPageChange={onPageChange}
        />
      </Hidden>
    </AppsContainer>
  );
};

export default Customers;
