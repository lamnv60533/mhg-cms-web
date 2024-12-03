import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import AdminHeader from "@csm/components/AdminHeader";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import Container from "@csm/components/Container";
import CoreTable from "@csm/components/Table/CoreTable.tsx";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { Hidden, Stack } from "@mui/material";
import { useIntl } from "react-intl";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import UIDatePicker from "../../@csm/components/DatePicker";
import React from "react";
import UISelect from "@csm/form-components/UISelect";
import { useNotifyHistory } from "@crema/hooks/notifySetting/useNotifyHistory.ts";
import {
  RoutePermittedRoleExport,
  RoutePermittedRoleWrite,
  RoutePermittedRoleDelete
} from "@crema/constants/AppEnums.ts";

const NotifyHistory = () => {
  const { messages } = useIntl();
  const { notifications, notifyCount, page, onPageChange } = useNotifyHistory({
    permittedRole: [
      RoutePermittedRoleWrite.NotificationMaster,
      RoutePermittedRoleDelete.NotificationMaster
    ]
  });

  return (
    <Container
      title={messages["sidebar.notifyHistory"] as string}
      titleStyle={{
        fontSize: 20
      }}
    >
      <Stack flexDirection="row" py="18px" px="32px" gap={10}>
        <Stack flex={1}>
          <IntlMessages id="notify.from" />
          <UIDatePicker />
        </Stack>
        <Stack flex={1}>
          <IntlMessages id="notify.to" />
          <UIDatePicker />
        </Stack>
        <Stack flex={1}>
          <UISelect
            multiple
            name="sendStatus"
            value={[]}
            options={[
              {
                value: Status.success,
                label: messages["common.success"].toString()
              },
              {
                value: Status.failed,
                label: messages["common.failed"].toString()
              }
            ]}
            label={messages["notify.sendStatus"] as string}
          />
        </Stack>
      </Stack>
      <AdminHeader
        page={page.value}
        isSearch={false}
        addIcon={false}
        addTitle={messages["notify.dataFilter"].toString()}
        pageCount={notifyCount}
        handlePageChange={onPageChange}
        createTitle="notify.dataFilter"
        permittedRole={[
          RoutePermittedRoleExport.NotificationMaster,
          RoutePermittedRoleWrite.NotificationMaster
        ]}
        exportData={{
          name: `${messages["export.name.list"].toString()} ${messages["sidebar.notifyHistory"].toString()}`,
          tableData: notifications?.value.map((item) => ({
            [messages["table.notifyList.order"].toString()]: String(item.order),
            [messages["table.notifyList.title"].toString()]: item.title,
            [messages["table.notifyList.summary_content"].toString()]:
              item.summary_content,
            [messages["table.notifyList.sub_categories"].toString()]:
              item.sub_categories as string,
            [messages["table.notifyList.province"].toString()]: item.province,
            [messages["table.notifyList.district"].toString()]: item.district,
            [messages["table.notifyList.ward"].toString()]: item.ward,
            [messages["table.notifyList.timeSend"].toString()]: item.timeSend,
            [messages["table.notifyList.status"].toString()]:
              mapStatus[item.status as Status].text,
            [messages["table.notifyList.failed_reason"].toString()]:
              item.failed_reason
          }))
        }}
      />

      <AppsContent
        sx={{
          paddingTop: 0,
          paddingBottom: 0
        }}
      >
        <CoreTable
          tableName="notifyList"
          tableData={notifications.value}
          defaultValue={{
            order: 1,
            title: "",
            summary_content: "",
            sub_categories: "",
            province: "",
            district: "",
            ward: "",
            timeSend: "",
            status: "",
            failed_reason: ""
          }}
          customColumns={{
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

export default NotifyHistory;
