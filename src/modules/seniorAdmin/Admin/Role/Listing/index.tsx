import React, { useCallback, useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { Button, Hidden, styled, useMediaQuery, useTheme } from "@mui/material";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import plusIcon from "/assets/images/Plus.svg";
import ExcelFileIcon from "/assets/images/ExcelFile_Icon.svg";
import { RoleDataType } from "@csm/types/admin/UserApp.ts";
import { useNavigate } from "react-router-dom";
import { ADD_ROLE } from "@csm/constants/AppConstant.ts";
import SearchBar from "@csm/components/SearchBar";
import { Fonts } from "@crema/constants/AppEnums";
import Container from "@csm/components/Container";
import { ListingTableData } from "@csm/constants/AppInterfaces.ts";
import ListingTable from "@csm/components/ListingTable";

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

type RoleType = {
  roleCount: number;
  roles: RoleDataType[];
};
const Roles = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
  const [
    {
      apiData: { roles, roleCount },
    },
    { setQueryParams },
  ] = useGetDataApi<RoleType>(
    "/api/admin/roles",
    {
      roles: [],
      roleCount: 0,
    } as RoleType,
    {},
    false,
  );

  const [page, setPage] = useState(0);
  const [search, setSearchQuery] = useState("");
  const tableData = useCallback((data?: RoleDataType) => {
    return [
      {
        title: "seniorAdmin.role.tableHeader.roleName",
        tableCellProps: {
          component: "th",
          scope: "row",
          style: {
            width: "200px",
          },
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
            {data?.roleName}
          </Box>
        ),
      },
      {
        title: "seniorAdmin.role.tableHeader.roleDescription",
        content: data?.roleDescription,
      },
      {
        title: "seniorAdmin.user.tableHeader.creator",
        tableCellProps: {
          style: {
            width: "120px",
          },
        },
        content: data?.creator,
      },
      {
        title: "seniorAdmin.user.tableHeader.creationDate",
        tableCellProps: {
          style: {
            width: "120px",
          },
        },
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
      title={messages["sidebar.admin.roles"] as string}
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
          <SearchBar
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
              onClick={() => navigate(ADD_ROLE)}
            >
              {matches ? (messages["seniorAdmin.user.create"] as string) : ""}
            </AdminButton>
            <Hidden smDown>
              <AppsPagination
                rowsPerPage={10}
                count={roleCount}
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
        <ListingTable
          data={roles}
          tableConfig={tableData}
          isOrder
          isStop={false}
        />
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={roleCount}
          page={page}
          onPageChange={onPageChange}
        />
      </Hidden>
    </Container>
  );
};

export default Roles;
