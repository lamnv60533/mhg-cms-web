import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import {
  RoutePermittedRoleDelete,
  RoutePermittedRoleExport,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import { getFormattedDate } from "@crema/helpers/DateHelper";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import AdminHeader from "@csm/components/AdminHeader";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import Container from "@csm/components/Container";
import CoreTable from "@csm/components/Table/CoreTable.tsx";
import {
  ADD_CUSTOMER_USER,
  EDIT_CUSTOMER_USER
} from "@csm/constants/AppConstant.ts";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { UserDataType, UserDataTypeInterface } from "@csm/types/UserApp";
import { Hidden } from "@mui/material";
import Box from "@mui/material/Box";
import { useSignal } from "@preact/signals-react";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";

const UserCustomers = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const queryParam = useSignal<string>();
  const {
    loading,
    rawData: rawUsers,
    data: users,
    total: userCount,
    page,
    handleRemove,
    handleUpdateStatus
  } = useCommonGetList<UserDataType, UserDataTypeInterface>({
    url: "/users/customer",
    additionalParams: {
      email: queryParam.value,
      telephone_number: queryParam.value
    },
    mapData: (item) => {
      return {
        id: item.id,
        fullName: `${item.surname} ${item.name}`,
        userName: item.user_name,
        email: item.email,
        phoneNumber: item.telephone_number,
        birthDay: getFormattedDate(item.date_of_birth, "DD/MM/YYYY"),
        status: item.status,
        creator: item.created_by,
        creationDate: getFormattedDate(item.created_at, "DD/MM/YYYY"),
        customer: item?.customer?.account_name
      };
    },
    permittedRole: [
      RoutePermittedRoleExport.MasterUser,
      RoutePermittedRoleWrite.MasterUser
    ]
  });

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  const handleSearch = (value: string) => {
    queryParam.value = value;
  };

  return (
    <Container
      title={messages["sidebar.admin.customer"] as string}
      titleStyle={{
        fontSize: 20
      }}
    >
      <AdminHeader
        page={page.value}
        handleAdd={() => navigate(ADD_CUSTOMER_USER)}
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
            [messages["table.userList.customer"].toString()]: user.customer,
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
            navigate(EDIT_CUSTOMER_USER, { state: { item: rawUsers[index] } })
          }
          handleRemove={(item) => handleRemove(item.id, "/users")}
          handleStop={(item, index) => {
            handleUpdateStatus(
              rawUsers[index],
              mapStatus[item.status].oposite,
              "/users"
            );
          }}
          defaultValue={{
            fullName: "",
            userName: "",
            customer: "",
            email: "",
            phoneNumber: "",
            birthDay: "",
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

export default UserCustomers;
