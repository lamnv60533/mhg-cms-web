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
            title={messages["points-histories"] as string}
            titleStyle={{
                fontSize: 20,
            }}
        >
            <HistoryHeader
                page={page.value}
                pageCount={pointHistoriesCount}
                handlePageChange={onPageChange}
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