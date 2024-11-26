import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import {
  RoutePermittedRoleExport,
  RoutePermittedRoleWrite,
  RoutePermittedRoleDelete
} from "@crema/constants/AppEnums";
import { useUserList } from "@crema/hooks/superAdmin/useUserList.ts";
import AdminHeader from "@csm/components/AdminHeader";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import Container from "@csm/components/Container";
import CoreTable from "@csm/components/Table/CoreTable.tsx";
import { EDIT_USER } from "@csm/constants/AppConstant.ts";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { Hidden } from "@mui/material";
import Box from "@mui/material/Box";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const {
    users,
    userCount,
    page,
    rawUsers,
    loading,
    handleRemove,
    handleUpdateStatus,
    handleSearch,
    onPageChange
  } = useUserList({
    permittedRole: [
      RoutePermittedRoleExport.MasterUser,
      RoutePermittedRoleWrite.MasterUser
    ]
  });

  return (
    <Container
      title={messages["sidebar.admin.users"] as string}
      titleStyle={{
        fontSize: 20
      }}
    >
      <AdminHeader
        page={page.value}
        pageCount={userCount}
        handlePageChange={onPageChange}
        createTitle={null}
        handleSearch={(event) => handleSearch(event.target.value)}
        permittedRole={[
          RoutePermittedRoleExport.MasterUser,
          RoutePermittedRoleWrite.MasterUser
        ]}
        exportData={{
          name: `${messages["export.name.list"].toString()} ${messages["sidebar.admin.users"].toString()}`,
          tableData: users.map((user) => ({
            [messages["table.userList.fullName"].toString()]: user.fullName,
            [messages["table.userList.userName"].toString()]: user.userName,
            [messages["table.userList.email"].toString()]: user.email,
            [messages["table.userList.phoneNumber"].toString()]:
              user.phoneNumber,
            [messages["table.userList.birthDay"].toString()]: user.birthDay,
            [messages["table.userList.role"].toString()]: user.role,
            [messages["table.userList.status"].toString()]: user.status,
            [messages["table.userList.creator"].toString()]: user.creator,
            [messages["table.userList.creationDate"].toString()]:
              user.creationDate
          }))
        }}
      />

      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5
        }}
      >
        <CoreTable
          loading={loading}
          tableName="userList"
          tableData={users}
          permittedRole={RoutePermittedRoleWrite.MasterUser}
          permittedDeleteRole={RoutePermittedRoleDelete.MasterUser}
          showRemove
          isOrderAction
          handleEdit={(_, index) =>
            navigate(EDIT_USER, { state: { item: rawUsers[index] } })
          }
          handleRemove={(item) => handleRemove(item.id)}
          handleStop={(item, index) => {
            return handleUpdateStatus(
              rawUsers[index],
              mapStatus[item.status].oposite
            );
          }}
          defaultValue={{
            fullName: "",
            userName: "",
            email: "",
            phoneNumber: "",
            birthDay: "",
            role: "",
            status: "",
            creator: "",
            creationDate: ""
          }}
          customColumns={{
            fullName: {
              cell: (info) => (
                <Box
                  sx={{
                    color: "primary.main",
                    display: "inline-block"
                  }}
                >
                  {info.getValue()}
                </Box>
              ), // Capitalize first letter of the column name
              enableSorting: false
            },
            status: {
              cell: (info) => {
                const value = mapStatus[info.getValue() as Status];
                return <BadgeCustom color={value?.color} value={value?.text} />;
              }
            }
          }}
        />
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={userCount}
          page={page.value}
          onPageChange={onPageChange}
        />
      </Hidden>
    </Container>
  );
};

export default Users;
