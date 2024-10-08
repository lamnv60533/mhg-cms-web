import React, { useCallback, useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { Hidden } from "@mui/material";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import { RoleDataType } from "@csm/types/admin/UserApp.ts";
import Container from "@csm/components/Container";
import { ListingTableData } from "@csm/constants/AppInterfaces.ts";
import ListingTable from "@csm/components/ListingTable";
import AdminHeader from "@csm/components/AdminHeader";

type RoleType = {
  roleCount: number;
  roles: RoleDataType[];
};
const Roles = () => {
  const { messages } = useIntl();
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
      <AdminHeader
        page={page}
        pageCount={roleCount}
        handlePageChange={onPageChange}
        handleSearch={onSearchCustomer}
      />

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
