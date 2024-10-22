import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import { useUserList } from "@crema/hooks/superAdmin/useUserList.ts";
import AdminHeader from "@csm/components/AdminHeader";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import Container from "@csm/components/Container";
import CoreTable from "@csm/components/Table/CoreTable.tsx";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { Hidden } from "@mui/material";
import Box from "@mui/material/Box";
import { useIntl } from "react-intl";

const Users = () => {
  const { messages } = useIntl();
  const { users, userCount, page, onPageChange, onSearchCustomer } =
    useUserList();

  return (
    <Container
      title={messages["sidebar.admin.users"] as string}
      titleStyle={{
        fontSize: 20,
      }}
    >
      <AdminHeader
        page={page}
        pageCount={userCount}
        handlePageChange={onPageChange}
        handleSearch={onSearchCustomer}
      />

      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5,
        }}
      >
        <CoreTable
          tableName="userList"
          tableData={users}
          isOrderAction
          defaultValue={{
            fullName: "",
            userName: "",
            email: "",
            phoneNumber: "",
            birthDay: "",
            role: "",
            status: "",
            creator: "",
            creationDate: "",
          }}
          customColumns={{
            fullName: {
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
              ), // Capitalize first letter of the column name
              enableSorting: false,
            },
            status: {
              cell: (info) => {
                const value = mapStatus[info.getValue() as Status];
                return <BadgeCustom color={value?.color} value={value?.text} />;
              },
            },
          }}
        />
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={userCount}
          page={page}
          onPageChange={onPageChange}
        />
      </Hidden>
    </Container>
  );
};

export default Users;
