import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import {
  RoutePermittedRoleExport,
  RoutePermittedRoleWrite,
  RoutePermittedRoleDelete
} from "@crema/constants/AppEnums";
import { useRoleList } from "@crema/hooks/superAdmin/useRoleList.ts";
import AdminHeader from "@csm/components/AdminHeader";
import Container from "@csm/components/Container";
import CoreTable from "@csm/components/Table/CoreTable";
import { ADD_ROLE, EDIT_ROLE } from "@csm/constants/AppConstant.ts";
import { Hidden } from "@mui/material";
import Box from "@mui/material/Box";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";

const Roles = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();

  const {
    page,
    roles,
    roleCount,
    loading,
    rawData,
    handleRemove,
    handleSearch,
    onPageChange
  } = useRoleList({
    permittedRole: [RoutePermittedRoleWrite.Role, RoutePermittedRoleDelete.Role]
  });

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
        permittedRole={[
          RoutePermittedRoleExport.Role,
          RoutePermittedRoleWrite.Role
        ]}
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
          permittedRole={RoutePermittedRoleWrite.Role}
          permittedDeleteRole={RoutePermittedRoleDelete.Role}
          showRemove
          handleRemove={(item) => handleRemove(item.id)}
          handleEdit={(_, index) =>
            navigate(EDIT_ROLE, { state: { item: rawData[index] } })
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
