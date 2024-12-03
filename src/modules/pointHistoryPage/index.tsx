import AppTableContainer from "@crema/components/AppTableContainer";
import { RoutePermittedRoleExport, RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import { usePointHistoryList } from "@crema/hooks/pointHistory/userPointHistoryList";
import { subCategories } from "@crema/hooks/useInit";
import Container from "@csm/components/Container";
import HistoryHeader from "@csm/components/HistoryHeader";
import PointHistoryHeader from "@csm/components/HistoryHeader/PointHistoryHeader";
import CoreTable from "@csm/components/Table/CoreTable";
import { accumulationMethodOption } from "@csm/types/PointHistory";
import { Link, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useIntl } from "react-intl";

const PointHistoryPage = () => {
    const { messages } = useIntl();
    const optionSubIndustry = subCategories.value.map((item) => ({
        label: item.name,
        value: item.id,
    }));

    const {
        loading,
        pointHistories,
        pointHistoriesCount,
        page,
        onPageChange,
        setQueryParams
    } = usePointHistoryList({
        permittedRole: [
            RoutePermittedRoleExport.MasterUser,
            RoutePermittedRoleWrite.MasterUser
        ]
    });

    const methods = useForm({
        defaultValues: {
            dateFrom: null,
            dateTo: null,
            pointRedemptionType: accumulationMethodOption[0].value,
            subCategory: optionSubIndustry[0].value,
        },
    });

    const handleFormSubmit = (data) => {
        const queryParams = {
            start_date: data.dateFrom ? data.dateFrom.format("YYYY-MM-DD") : undefined,
            end_date: data.dateTo ? data.dateTo.format("YYYY-MM-DD") : undefined,
            accumulation_method: data.pointRedemptionType,
            sub_category: data.subCategory,
        };

        setQueryParams(queryParams);
    };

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
                onFilter={methods.handleSubmit(handleFormSubmit)}
                exportData={{
                    name: `${messages["export.name.list"].toString()} ${messages["sidebar.pointHistories"].toString()}`,
                    tableData: pointHistories.map((pointHistory) => ({
                        [messages["table.pointHistoryList.accumulationType"].toString()]: pointHistory.accumulationType,
                        [messages["table.pointHistoryList.documentNumber"].toString()]: pointHistory.documentNumber,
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
                <PointHistoryHeader control={methods.control} />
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
                        convertedValue: "",
                        convertedPoints: "",
                        recognizedValue: "",
                        recognizedPoints: ""
                    }}
                    customColumns={{
                        serialNumber: {
                            cell: (info) => {
                                const index = (page.value * 10) + info.row.index + 1;
                                return (
                                    <Link
                                        sx={{
                                            textDecoration: "none",
                                            color: "rgb(17, 24, 39)",
                                        }}>
                                        {index}
                                    </Link>
                                )
                            }
                        },
                        convertedValue: {
                            cell: (info) => {
                                return (
                                    <Typography pr={5} width="100%" textAlign="center">
                                        {info.row.original.convertedValue}
                                    </Typography>
                                )
                            }
                        },
                        convertedPoints: {
                            cell: (info) => {
                                return (
                                    <Typography pr={5} width="100%" textAlign="center">
                                        {info.row.original.convertedPoints}
                                    </Typography>
                                )
                            }
                        },
                        recognizedValue: {
                            cell: (info) => {
                                return (
                                    <Typography pr={5} width="100%" textAlign="center">
                                        {info.row.original.recognizedValue}
                                    </Typography>
                                )
                            }
                        },
                        recognizedPoints: {
                            cell: (info) => {
                                return (
                                    <Typography pr={5} width="100%" textAlign="center">
                                        {info.row.original.recognizedPoints}
                                    </Typography>
                                )
                            }
                        },
                    }}
                />
            </AppTableContainer>
        </Container >
    );
}

export default PointHistoryPage