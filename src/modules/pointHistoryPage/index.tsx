import AppTableContainer from "@crema/components/AppTableContainer";
import { RoutePermittedRoleExport, RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import { usePointHistoryList } from "@crema/hooks/pointHistory/userPointHistoryList";
import Container from "@csm/components/Container";
import HistoryHeader from "@csm/components/HistoryHeader";
import PointHistoryHeader from "@csm/components/HistoryHeader/PointHistoryHeader";
import CoreTable from "@csm/components/Table/CoreTable";
import { useIntl } from "react-intl";

const PointHistoryPage = () => {
    const { messages } = useIntl();

    const {
        loading,
        pointHistories,
        pointHistoriesCount,
        page,
        onPageChange
    } = usePointHistoryList({
        permittedRole: [
            RoutePermittedRoleExport.MasterUser,
            RoutePermittedRoleWrite.MasterUser
        ]
    });

    return (
        <Container
            title={messages["sidebar.pointHistories"] as string}
            titleStyle={{
                fontSize: 20,
            }}
        >
            <HistoryHeader
                page={page.value}
                pageCount={pointHistoriesCount}
                handlePageChange={onPageChange}
                exportData={{
                    name: `${messages["export.name.list"].toString()} ${messages["sidebar.pointHistories"].toString()}`,
                    tableData: pointHistories.map((pointHistory) => ({
                        [messages["table.pointHistoryList.serialNumber"].toString()]: pointHistory.serialNumber.toString(),
                        [messages["table.pointHistoryList.accumulationType"].toString()]: pointHistory.accumulationType,
                        [messages["table.pointHistoryList.documentNumber"].toString()]: pointHistory.documentNumber.toString(),
                        [messages["table.pointHistoryList.recognitionDate"].toString()]: pointHistory.recognitionDate,
                        [messages["table.pointHistoryList.subIndustry"].toString()]: pointHistory.subIndustry,
                        [messages["table.pointHistoryList.customerCode"].toString()]: pointHistory.customerCode,
                        [messages["table.pointHistoryList.customerName"].toString()]: pointHistory.customerName,
                        [messages["table.pointHistoryList.convertedValue"].toString()]: pointHistory.convertedValue.toString(),
                        [messages["table.pointHistoryList.convertedPoints"].toString()]: pointHistory.convertedPoints.toString(),
                        [messages["table.pointHistoryList.recognizedValue"].toString()]: pointHistory.recognizedValue.toString(),
                        [messages["table.pointHistoryList.recognizedPoints"].toString()]: pointHistory.recognizedPoints.toString()
                    })),
                }}
            >
                <PointHistoryHeader />
            </HistoryHeader>
            <AppTableContainer>
                <CoreTable
                    loading={loading}
                    tableName="pointHistoryList"
                    tableData={pointHistories}
                    isOrderAction={false}
                    defaultValue={{
                        serialNumber: "",
                        accumulationType: "",
                        documentNumber: "",
                        recognitionDate: "",
                        subIndustry: "",
                        customerCode: "",
                        customerName: "",
                        convertedValue: 0,
                        convertedPoints: 0,
                        recognizedValue: 0,
                        recognizedPoints: 0
                    }}
                />
            </AppTableContainer>
        </Container >
    );
}

export default PointHistoryPage