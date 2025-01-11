import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import {
  RoutePermittedRoleDelete,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import { useNotifyManual } from "@crema/hooks/notifySetting/useNotifyManual.ts";
import AdminHeader from "@csm/components/AdminHeader";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import Container from "@csm/components/Container";
import CoreTable from "@csm/components/Table/CoreTable.tsx";
import { ADD_NOTIFICATION_MANUAL } from "@csm/constants/AppConstant.ts";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { Hidden } from "@mui/material";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";

const NotifyManual = () => {
  const { messages } = useIntl();
  const {
    loading,
    notifications,
    notifyCount,
    page,
    rawData,
    onPageChange,
    handleRemove,
    handleUpdateStatus,
    handleSearch
  } = useNotifyManual({
    permittedRole: [
      RoutePermittedRoleWrite.NotificationMaster,
      RoutePermittedRoleDelete.NotificationMaster
    ]
  });
  const navigate = useNavigate();

  return (
    <Container
      title={messages["sidebar.notifyManual"] as string}
      titleStyle={{
        fontSize: 20
      }}
    >
      <AdminHeader
        page={page.value}
        isExport={false}
        pageCount={notifyCount}
        navigateUrl={ADD_NOTIFICATION_MANUAL}
        handlePageChange={onPageChange}
        handleSearch={(event) => handleSearch(event.target.value)}
      />

      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5
        }}
      >
        <CoreTable
          tableName="notifyList"
          loading={loading}
          tableData={notifications}
          isOrderAction
          permittedRole={[RoutePermittedRoleWrite.NotificationMaster]}
          permittedDeleteRole={RoutePermittedRoleDelete.NotificationMaster}
          showRemove
          handleEdit={(_, index) => {
            navigate(ADD_NOTIFICATION_MANUAL, {
              state: { item: rawData[index] }
            });
          }}
          handleRemove={(item) => handleRemove(item.id)}
          handleStop={(item, index) => {
            return handleUpdateStatus(
              rawData[index],
              mapStatus[item.status].oposite
            );
          }}
          defaultValue={{
            title: "",
            content: "",
            sub_categories: "",
            province: "",
            timeSend: [],
            status: ""
          }}
          customColumns={{
            timeSend: {
              cell: (info) => {
                return (
                  <p style={{ whiteSpace: "pre", textAlign: "end" }}>
                    {info.getValue()}
                  </p>
                );
              }
            },
            province: {
              cell: (info) => {
                return (
                  <p
                    style={{
                      whiteSpace: "nowrap",
                      textAlign: "end",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: "300px"
                    }}
                  >
                    {info.getValue()}
                  </p>
                );
              }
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
          count={notifyCount}
          page={page.value}
          onPageChange={onPageChange}
        />
      </Hidden>
    </Container>
  );
};

export default NotifyManual;
