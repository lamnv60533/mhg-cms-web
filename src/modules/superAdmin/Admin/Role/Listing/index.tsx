import React from "react";
import { useIntl } from "react-intl";
import { Hidden } from "@mui/material";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import Container from "@csm/components/Container";
import AdminHeader from "@csm/components/AdminHeader";
import CoreTable from "@csm/components/Table/CoreTable";
import { ADD_ROLE } from "@csm/constants/AppConstant.ts";
import { useRoleList } from "@crema/hooks/superAdmin/useRoleList.ts";
import AppTableContainer from "@crema/components/AppTableContainer";

const Roles = () => {
  const { messages } = useIntl();

  const { page, roles, roleCount, loading, onPageChange, onSearchCustomer } =
    useRoleList();

  return (
    <Container
      title={messages["sidebar.admin.roles"] as string}
      titleStyle={{
        fontSize: 20,
      }}
    >
      <AdminHeader
        page={page.value}
        pageCount={roleCount}
        handlePageChange={onPageChange}
        handleSearch={onSearchCustomer}
        navigateUrl={ADD_ROLE}
      />

      <AppTableContainer>
        <CoreTable
          loading={loading}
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
                    display: "inline-block",
                  }}
                >
                  {info.getValue()}
                </Box>
              ),
            },
          }}
        />
      </AppTableContainer>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={roleCount}
          page={page.value}
          onPageChange={onPageChange}
        />
      </Hidden>
    </Container>
  );
};

export default Roles;
