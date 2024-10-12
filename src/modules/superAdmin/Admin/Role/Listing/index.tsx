import React from "react";
import { useIntl } from "react-intl";
import { Hidden } from "@mui/material";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import Container from "@csm/components/Container";
import AdminHeader from "@csm/components/AdminHeader";
import CoreTable from "@csm/components/Table/CoreTable.tsx";
import { ADD_ROLE } from "@csm/constants/AppConstant.ts";
import { useRoleList } from "@crema/hooks/superAdmin/useRoleList.ts";

const Roles = () => {
  const { messages } = useIntl();

  const { roles, roleCount, page, onPageChange, onSearchCustomer } =
    useRoleList();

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
        navigateUrl={ADD_ROLE}
      />

      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5,
        }}
      >
        <CoreTable
          tableName="roleList"
          tableData={roles}
          isStop={false}
          isOrderAction
          defaultValue={{
            roleName: "",
            roleDescription: "",
            creator: "",
            creationDate: "",
          }}
          customColumns={{
            roleName: {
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
              ),
            },
          }}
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
