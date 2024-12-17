import AppTableContainer from "@crema/components/AppTableContainer";
import {
  RoutePermittedRoleExport,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import { useGiftHistoryList } from "@crema/hooks/giftHistory/useGiftHistoryList";
import Container from "@csm/components/Container";
import HistoryHeader from "@csm/components/HistoryHeader";
import GiftHistoryHeader from "@csm/components/HistoryHeader/GiftHistoryHeader";
import CoreTable from "@csm/components/Table/CoreTable";
import { Link, Typography } from "@mui/material";
import dayjs from "dayjs";
import { useForm } from "react-hook-form";
import { useIntl } from "react-intl";

const GiftHistoryPage = () => {
  const { messages } = useIntl();
  const {
    giftHistories,
    page,
    loading,
    queryParams,
    giftHistoriesCount,
    onPageChange
  } = useGiftHistoryList({
    permittedRole: [
      RoutePermittedRoleExport.MasterUser,
      RoutePermittedRoleWrite.MasterUser
    ]
  });

  const methods = useForm({
    defaultValues: {
      dateFrom: null,
      dateTo: null
    }
  });

  const handleFormSubmit = (data) => {
    queryParams.value = {
      from_date: data?.dateFrom
        ? dayjs(data?.dateFrom).format("YYYY-MM-DD")
        : null,
      to_date: data?.dateTo
        ? dayjs(data?.dateTo).add(1, "day").format("YYYY-MM-DD")
        : null
    };
    page.value = 0;
  };

  return (
    <Container
      title={messages["sidebar.giftHistories"] as string}
      titleStyle={{
        fontSize: 20
      }}
    >
      <HistoryHeader
        page={page.value}
        pageCount={giftHistoriesCount}
        handlePageChange={onPageChange}
        onFilter={methods.handleSubmit(handleFormSubmit)}
        exportData={{
          name: `${messages["export.name.list"].toString()} ${messages["sidebar.giftHistories"].toString()}`,
          tableData: giftHistories.map((giftHistory) => ({
            [messages["table.giftHistoryList.documentNumber"].toString()]:
              giftHistory.documentNumber,
            [messages["table.giftHistoryList.recognitionDate"].toString()]:
              giftHistory.recognitionDate,
            [messages["table.giftHistoryList.customerCode"].toString()]:
              giftHistory.customerCode,
            [messages["table.giftHistoryList.customerName"].toString()]:
              giftHistory.customerName,
            [messages["table.giftHistoryList.productCode"].toString()]:
              giftHistory.productCode,
            [messages["table.giftHistoryList.productName"].toString()]:
              giftHistory.productName,
            [messages["table.giftHistoryList.convertedQuantity"].toString()]:
              giftHistory.convertedQuantity?.toString(),
            [messages["table.giftHistoryList.convertedUnit"].toString()]:
              giftHistory.convertedUnit,
            [messages["table.giftHistoryList.convertedPoints"].toString()]:
              giftHistory.convertedPoints?.toString()
          }))
        }}
      >
        <GiftHistoryHeader control={methods.control} />
      </HistoryHeader>
      <AppTableContainer>
        <CoreTable
          loading={loading}
          tableName="giftHistoryList"
          tableData={giftHistories}
          isOrderAction={false}
          defaultValue={{
            serialNumber: "",
            documentNumber: "",
            recognitionDate: "",
            customerCode: "",
            customerName: "",
            productCode: "",
            productName: "",
            convertedQuantity: 0,
            convertedUnit: "",
            convertedPoints: 0
          }}
          customColumns={{
            serialNumber: {
              cell: (info) => {
                return (
                  <Link
                    sx={{
                      textDecoration: "none",
                      color: "rgb(17, 24, 39)"
                    }}
                  >
                    {info.row.original.serialNumber}
                  </Link>
                );
              }
            },
            convertedPoints: {
              cell: (info) => {
                return (
                  <Typography pr={5} width="100%" textAlign="center">
                    {info.row.original.convertedPoints}
                  </Typography>
                );
              }
            },
            convertedQuantity: {
              cell: (info) => {
                return (
                  <Typography pr={5} width="100%" textAlign="center">
                    {info.row.original.convertedQuantity}
                  </Typography>
                );
              }
            },
            convertedUnit: {
              cell: (info) => {
                return (
                  <Typography pr={5} width="100%" textAlign="center">
                    {info.row.original.convertedUnit}
                  </Typography>
                );
              }
            }
          }}
        />
      </AppTableContainer>
    </Container>
  );
};

export default GiftHistoryPage;
