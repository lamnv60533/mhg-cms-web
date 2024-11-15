import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import { useSurveyType } from "../../../hooks/survey/useSurveyType";
import { Link, useNavigate } from "react-router-dom";
import { useIntl } from "react-intl";
import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import ButtonAdd from "@csm/components/Button/ButtonAdd";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { Hidden } from "@mui/material";
import dayjs from "dayjs";
import { useRankingClassify } from "../../../hooks/ranking/useRankingClassify";
import { RankingClassifyTable } from "@csm/types/Ranking";

const RankingClassify = () => {
    const { messages } = useIntl();
    const navigate = useNavigate();
    const {
        loading,
        page,
        data,
        total,
        handleSearch,
        handleRemove,
        handleUpdateStatus
    } = useRankingClassify({
        permittedRole: [RoutePermittedRoleWrite.MasterUser]
    });

    return (
        <AppsContainer title={messages["sidebar.rankingClassification"] as string}>
            <AppsHeader>
                <CardTableHeader
                    onSearch={handleSearch}
                    onPageChange={(_, value: number) => {
                        page.value = value;
                    }}
                    listLength={data?.length}
                    totalProducts={total}
                    page={0}
                    trailingButton={
                        <ButtonAdd
                            permittedRole={[RoutePermittedRoleWrite.MasterUser]}
                            onClick={() => navigate("/ranking-classify/add")}
                        />
                    }
                />
            </AppsHeader>
            <AppsContent
                sx={{
                    paddingTop: 2.5,
                    paddingBottom: 2.5
                }}
            >
                <AppTableContainer>
                    <CoreTable
                        loading={loading}
                        tableName="ranking"
                        tableData={Array.isArray(data) ? data : []}
                        isOrderAction
                        permittedRole={[RoutePermittedRoleWrite.MasterUser]}
                        handleEdit={(item: RankingClassifyTable) => {
                            navigate(`/ranking-classify/edit/`, { state: { rankingClassifyProp: item } });
                        }}
                        handleRemove={(item: RankingClassifyTable) => {
                            handleRemove(item.id);
                        }}
                        handleStop={(item: RankingClassifyTable) => {
                            handleUpdateStatus(item, mapStatus[item.status].oposite);
                        }}
                        defaultValue={{
                            name: "",
                            desc: "",
                            revenueFrom: "",
                            revenueTo: "",
                            discount: "",
                            relagatedRevenue: "",
                            status: Status.active
                        }}
                        // customColumns={{
                        //     name: {
                        //         cell: (info) => (
                        //             <Link
                        //                 sx={{
                        //                     textDecoration: "none"
                        //                 }}
                        //             >
                        //                 {info.getValue()}
                        //             </Link>
                        //         )
                        //     },
                        //     status: {
                        //         cell: (info) => {
                        //             const value = mapStatus[info.getValue() as Status];
                        //             return (
                        //                 <BadgeCustom color={value?.color} value={value?.text} />
                        //             );
                        //         }
                        //     },
                        //     created_at: {
                        //         cell: (info) => {
                        //             return dayjs(info.getValue()).format("DD/MM/YYYY");
                        //         }
                        //     }
                        // }}
                    />
                </AppTableContainer>
            </AppsContent>

            <Hidden smUp>
                <AppsPagination
                    rowsPerPage={10}
                    count={1}
                    page={0}
                    onPageChange={(event: any, value: number) => {
                        throw new Error("Function not implemented.");
                    }}
                />
            </Hidden>
        </AppsContainer>
    );
}

export default RankingClassify