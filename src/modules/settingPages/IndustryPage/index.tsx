import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import { Hidden, Link } from "@mui/material";
import { useIntl } from "react-intl";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import {
  RoutePermittedRoleWrite,
  RoutePermittedRoleDelete
} from "@crema/constants/AppEnums";
import ButtonAdd from "@csm/components/Button/ButtonAdd";
import CoreTable from "@csm/components/Table/CoreTable";
import { useNavigate } from "react-router-dom";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";

interface SubCategory {
  id: number;
  async_id: string;
  name: string;
  created_by: string;
  created_date: string;
}

interface Category {
  id: number;
  async_id: string;
  name: string;
  created_by: string;
  created_date: string;
  sub_category: SubCategory[];
}

const IndustryPage = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const infoViewActionsContext = useInfoViewActionsContext();
  const {
    data: categoryData,
    total,
    loading,
    page,
    handleSearch,
    handleRemove
  } = useCommonGetList<any>({
    url: "/category",
    mapData: (item) => {
      return {
        id: item.id,
        name: item?.name || "",
        level: "1",
        code: item?.async_id || "",
        value: item?.name || "",
        parent: "",
        note: "",
        suCategory: item?.sub_category || [],
        createBy: item?.sub_category.created_by || ""
      };
    }
  });

  return (
    <AppsContainer title={messages["settings.industry.title"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            page.value = value;
          }}
          listLength={categoryData?.length}
          totalProducts={total}
          page={0}
          trailingButton={
            <ButtonAdd
              permittedRole={[RoutePermittedRoleWrite.SubCategory]}
              onClick={() => navigate("/industry/create")}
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
            tableName="industry"
            tableData={Array.isArray(categoryData) ? categoryData : []}
            isOrderAction
            permittedRole={[RoutePermittedRoleWrite.Category]}
            permittedDeleteRole={RoutePermittedRoleDelete.Category}
            showRemove
            isStop={false}
            handleEdit={(item: Category) => {
              navigate(`/industry/edit`, {
                state: { IndustryProp: item }
              });
            }}
            handleRemove={(item: any) => {
              if (item.suCategory.length > 0) {
                infoViewActionsContext.fetchError({
                  message:
                    "Bạn không thể xóa ngành hàng này vì đang chứa thương hiệu con"
                });
              } else {
                handleRemove(item.id);
              }
            }}
            defaultValue={{
              name: "",
              level: "",
              code: "",
              value: "",
              parent: "",
              note: ""
            }}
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
};

export default IndustryPage;
