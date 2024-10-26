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

const NotifyHistory = () => {
  const { messages } = useIntl();
  const { notifies, notifyCount, page, onPageChange, onSearchCustomer } =
    useNotifyHistory();

  return (
    <Container
      title={messages["notify.notifySample"] as string}
      titleStyle={{
        fontSize: 20,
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
                value: "1",
                label: messages["training.online"] as string,
              },
              {
                value: "2",
                label: messages["training.online"] as string,
              },
              {
                value: "3",
                label: messages["training.online"] as string,
              },
            ]}
            label={messages["notify.sendStatus"] as string}
          />
        </Stack>
      </Stack>
      <AdminHeader
        page={page}
        isSearch={false}
        pageCount={notifyCount}
        handlePageChange={onPageChange}
        handleSearch={onSearchCustomer}
        createTitle="notify.dataFilter"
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
          defaultValue={{
            order: 1,
            title: "",
            content: "",
            childCategoryApply: "",
            province: "",
            district: "",
            ward: "",
            dateSend: "",
            statusSend: "",
            reasonSendFail: "",
            userReceiveNotify: "",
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

export default NotifyHistory;
