import React from "react";
import { useIntl } from "react-intl";
import { Hidden } from "@mui/material";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import Container from "@csm/components/Container";
import AdminHeader from "@csm/components/AdminHeader";
import CoreTable from "@csm/components/Table/CoreTable";
import { ADD_ROLE, EDIT_ROLE } from "@csm/constants/AppConstant.ts";
import { useRoleList } from "@crema/hooks/superAdmin/useRoleList.ts";
import AppTableContainer from "@crema/components/AppTableContainer";
import { useNavigate } from "react-router-dom";

const Roles = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();

  const {
    page,
    roles,
    roleCount,
    loading,
    handleRemove,
    handleSearch,
    rawData,
    onPageChange
  } = useRoleList();

  return (
    <Container
      title={messages["sidebar.admin.roles"] as string}
      titleStyle={{
        fontSize: 20
      }}
    >
      <AdminHeader
        page={page.value}
        pageCount={roleCount}
        handlePageChange={onPageChange}
        createTitle={null}
        handleSearch={(event) => handleSearch(event.target.value)}
        navigateUrl={ADD_ROLE}
        exportData={{
          name: `${messages["export.name.list"].toString()} ${messages["sidebar.admin.roles"].toString()}`,
          tableData: roles.map((role) => ({
            [messages["table.roleList.roleName"].toString()]: role.roleName,
            [messages["table.roleList.roleDescription"].toString()]:
              role.roleDescription,
            [messages["table.roleList.creator"].toString()]: role.creator,
            [messages["table.roleList.creationDate"].toString()]:
              role.creationDate
          }))
        }}
      />

      <AppTableContainer>
        <CoreTable
          loading={loading}
          tableName="roleList"
          tableData={roles}
          isStop={false}
          isOrderAction
          handleRemove={(item) => handleRemove(item.id)}
          handleEdit={(item) =>
            navigate(EDIT_ROLE, {
              state: { item: rawData.find((rawItem) => rawItem.id === item.id) }
            })
          }
          defaultValue={{
            roleName: "",
            roleDescription: "",
            creator: "",
            creationDate: ""
          }}
          customColumns={{
            roleName: {
              cell: (info) => (
                <Box
                  sx={{
                    color: "primary.main",
                    display: "inline-block"
                  }}
                >
                  {info.getValue()}
                </Box>
              )
            }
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
