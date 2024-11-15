import AppTableContainer from "@crema/components/AppTableContainer";
import { RoutePermittedRoleExport, RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import { useGiftHistoryList } from "@crema/hooks/giftHistory/useGiftHistoryList";
import Container from "@csm/components/Container";
import HistoryHeader from "@csm/components/HistoryHeader";
import GiftHistoryHeader from "@csm/components/HistoryHeader/GiftHistoryHeader";
import CoreTable from "@csm/components/Table/CoreTable";
import { useIntl } from "react-intl";

const GiftHistoryPage = () => {
    const { messages } = useIntl();

    const {
        loading,
        giftHistories,
        giftHistoriesCount,
        page,
        onPageChange
    } = useGiftHistoryList({
        permittedRole: [
            RoutePermittedRoleExport.MasterUser,
            RoutePermittedRoleWrite.MasterUser
        ]
    });

    return (
        <Container
            title={messages["sidebar.giftHistories"] as string}
            titleStyle={{
                fontSize: 20,
            }}
        >
            <HistoryHeader
                page={page.value}
                pageCount={giftHistoriesCount}
                handlePageChange={onPageChange}
                exportData={{
                    name: `${messages["export.name.list"].toString()} ${messages["sidebar.giftHistories"].toString()}`,
                    tableData: giftHistories.map((giftHistory) => ({
                        [messages["table.giftHistoryList.serialNumber"].toString()]: giftHistory.serialNumber.toString(),
                        [messages["table.giftHistoryList.documentNumber"].toString()]: giftHistory.documentNumber.toString(),
                        [messages["table.giftHistoryList.recognitionDate"].toString()]: giftHistory.recognitionDate,
                        [messages["table.giftHistoryList.customerCode"].toString()]: giftHistory.customerCode,
                        [messages["table.giftHistoryList.customerName"].toString()]: giftHistory.customerName,
                        [messages["table.giftHistoryList.productCode"].toString()]: giftHistory.productCode,
                        [messages["table.giftHistoryList.productName"].toString()]: giftHistory.productName,
                        [messages["table.giftHistoryList.convertedQuantity"].toString()]: giftHistory.convertedQuantity.toString(),
                        [messages["table.giftHistoryList.convertedUnit"].toString()]: giftHistory.convertedUnit,
                        [messages["table.giftHistoryList.convertedPoints"].toString()]: giftHistory.convertedPoints.toString(),
                    })),
                }}
            >
                <GiftHistoryHeader />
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
                />
            </AppTableContainer>
        </Container >
    );
}

export default GiftHistoryPage