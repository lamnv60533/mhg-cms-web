import React, { useCallback, useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { Hidden, useMediaQuery, useTheme } from "@mui/material";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import AppSearchBar from "@crema/components/AppSearchBar";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import { AddFunctionDataType } from "@csm/types/admin/UserApp.ts";
import { useNavigate } from "react-router-dom";
import Container from "@csm/components/Container";
import { ListingTableData } from "@csm/constants/AppInterfaces.ts";
import ListingTable from "@csm/components/ListingTable";
import { CSMSwitch } from "@csm/components/CSMSwitch";

type AddType = {
  screenCount: number;
  screenDataList: AddFunctionDataType[];
};

const label = { inputProps: { "aria-label": "Switch " } };

const AddRole = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
  const [
    {
      apiData: { screenCount, screenDataList },
    },
    { setQueryParams },
  ] = useGetDataApi<AddType>(
    "/api/admin/addFunction",
    {
      screenCount: 0,
      screenDataList: [],
    } as AddType,
    {},
    false,
  );

  const [page, setPage] = useState(0);
  const [search, setSearchQuery] = useState("");
  const tableData = useCallback((data?: AddFunctionDataType) => {
    return [
      {
        title: "seniorAdmin.addRole.tableHeader.functionScreen",
        tableCellProps: {
          component: "th",
          scope: "row",
          style: {
            paddingLeft: 20,
          },
        },
        content: data?.functionScreen,
      },
      {
        title: "seniorAdmin.addRole.tableHeader.view",
        tableCellProps: {
          style: {
            width: "124px",
          },
        },
        content: <CSMSwitch {...label} />,
      },
      {
        title: "seniorAdmin.addRole.tableHeader.edit",
        tableCellProps: {
          style: {
            width: "124px",
          },
        },
        content: <CSMSwitch {...label} />,
      },
      {
        title: "seniorAdmin.addRole.tableHeader.export",
        tableCellProps: {
          style: {
            width: "124px",
          },
        },
        content: <CSMSwitch {...label} />,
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
      title={messages["sidebar.admin.addRole"] as string}
      isButton
      titleStyle={{
        fontSize: 20,
        cursor: "pointer",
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
            <Hidden smDown>
              <AppsPagination
                rowsPerPage={10}
                count={screenCount}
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
          data={screenDataList}
          tableConfig={tableData}
          isOrder={false}
        />
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={screenCount}
          page={page}
          onPageChange={onPageChange}
        />
      </Hidden>
    </Container>
  );
};

export default AddRole;
