import AppTableContainer from "@crema/components/AppTableContainer";
import {
  RoutePermittedRoleExport,
  RoutePermittedRoleWrite
} from "@crema/constants/AppEnums";
import { useRankingHistoryList } from "@crema/hooks/rankingHistory/useRankingHistoryList";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import Container from "@csm/components/Container";
import HistoryHeader from "@csm/components/HistoryHeader";
import RankingHistoryHeader from "@csm/components/HistoryHeader/RankingHistoryHeader";
import CoreTable from "@csm/components/Table/CoreTable";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { Link } from "@mui/material";
import dayjs from "dayjs";
import { useForm } from "react-hook-form";
import { useIntl } from "react-intl";

const RankingHistoryPage = () => {
  const { messages } = useIntl();

  const {
    loading,
    rankingHistories,
    rankingHistoriesCount,
    page,
    onPageChange,
    queryParams
  } = useRankingHistoryList({
    permittedRole: [
      RoutePermittedRoleExport.MasterUser,
      RoutePermittedRoleWrite.MasterUser
    ]
  });

  const methods = useForm({
    defaultValues: {
      dateFrom: null,
      dateTo: null,
      rankingType: [],
      rankingStatus: []
    }
  });

  const handleFormSubmit = (data) => {
    queryParams.value = {
      ranking_type: data?.rankingType,
      status: data?.rankingStatus,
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
      title={messages["sidebar.rankingHistories"] as string}
      titleStyle={{
        fontSize: 20
      }}
    >
      <HistoryHeader
        page={page.value}
        pageCount={rankingHistoriesCount}
        handlePageChange={onPageChange}
        onFilter={methods.handleSubmit(handleFormSubmit)}
        exportData={{
          name: `${messages["export.name.list"].toString()} ${messages["sidebar.rankingHistories"].toString()}`,
          tableData: rankingHistories.map((rankingHistory) => ({
            [messages["table.rankingHistoryList.customerCode"].toString()]:
              rankingHistory.customerCode,
            [messages["table.rankingHistoryList.customerName"].toString()]:
              rankingHistory.customerName,
            [messages[
              "table.rankingHistoryList.discountPercentage"
            ].toString()]: rankingHistory.discountPercentage.toString(),
            [messages["table.rankingHistoryList.downgradeMonths"].toString()]:
              rankingHistory.downgradeMonths.toString(),
            [messages["table.rankingHistoryList.downgradeReason"].toString()]:
              rankingHistory.downgradeReason,
            [messages["table.rankingHistoryList.downgradeTime"].toString()]:
              rankingHistory.downgradeTime,
            [messages["table.rankingHistoryList.lastOrderDate"].toString()]:
              rankingHistory.lastOrderDate,
            [messages["table.rankingHistoryList.rankingType"].toString()]:
              rankingHistory.rankingType,
            [messages["table.rankingHistoryList.recognitionDate"].toString()]:
              rankingHistory.recognitionDate,
            [messages[
              "table.rankingHistoryList.salesAtRecognition"
            ].toString()]: rankingHistory.salesAtRecognition.toString(),
            [messages["table.rankingHistoryList.salesCalculation"].toString()]:
              rankingHistory.salesCalculation.toString(),
            [messages["table.rankingHistoryList.status"].toString()]:
              rankingHistory.status
          }))
        }}
      >
        <RankingHistoryHeader control={methods.control} />
      </HistoryHeader>
      <AppTableContainer>
        <CoreTable
          loading={loading}
          tableName="rankingHistoryList"
          tableData={rankingHistories}
          isOrderAction={false}
          defaultValue={{
            serialNumber: "",
            customerCode: "",
            customerName: "",
            rankingType: "",
            salesCalculation: "",
            discountPercentage: 0,
            recognitionDate: "",
            salesAtRecognition: "",
            lastOrderDate: "",
            downgradeMonths: 0,
            downgradeTime: "",
            downgradeReason: "",
            status: ""
          }}
          customColumns={{
            serialNumber: {
              cell: (info) => {
                const index = page.value * 10 + info.row.index + 1;
                return (
                  <Link
                    sx={{
                      textDecoration: "none",
                      color: "rgb(17, 24, 39)"
                    }}
                  >
                    {index}
                  </Link>
                );
              }
            },
            status: {
              cell: (info) => {
                const value = mapStatus[info.getValue() as Status];
                const text =
                  value?.text === messages["common.active"]
                    ? "Đang sử dụng"
                    : "Đã kết thúc";
                return <BadgeCustom color={value?.color} value={text} />;
              }
            }
          }}
        />
      </AppTableContainer>
    </Container>
  );
};

export default RankingHistoryPage;
