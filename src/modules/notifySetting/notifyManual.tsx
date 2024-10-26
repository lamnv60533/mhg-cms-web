import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import AdminHeader from "@csm/components/AdminHeader";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import Container from "@csm/components/Container";
import CoreTable from "@csm/components/Table/CoreTable.tsx";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { Hidden } from "@mui/material";
import { useIntl } from "react-intl";
import { useNotifyManual } from "@crema/hooks/notifySetting/useNotifyManual.ts";
import { ADD_NOTIFICATION_MANUAL } from "@csm/constants/AppConstant.ts";

const NotifyManual = () => {
  const { messages } = useIntl();
  const { notifies, notifyCount, page, onPageChange, onSearchCustomer } =
    useNotifyManual();

  return (
    <Container
      title={messages["sidebar.notifyManual"] as string}
      titleStyle={{
        fontSize: 20,
      }}
    >
      <AdminHeader
        page={page}
        isExport={false}
        pageCount={notifyCount}
        navigateUrl={ADD_NOTIFICATION_MANUAL}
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
          tableName="notifyList"
          tableData={notifies}
          isOrderAction
          defaultValue={{
            title: "",
            content: "",
            childCategory: "",
            province: "",
            district: "",
            ward: "",
            timeSend: "",
            status: "",
          }}
          customColumns={{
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
          count={notifyCount}
          page={page}
          onPageChange={onPageChange}
        />
      </Hidden>
    </Container>
  );
};

export default NotifyManual;
