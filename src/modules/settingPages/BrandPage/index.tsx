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

const BrandPage = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const { data, total, loading, page, handleSearch, handleRemove } = useCommonGetList<any>({
    url: "/sub-category",
    mapData: (item) => {
      return {
        id: item.id,
        name: item?.name || "",
        level: "2",
        code: item?.async_id || "",
        value: item?.name || "",
        parent: item?.category.name || "",
        categoryId: item?.category.id || "",
      };
    }
  });

  return (
    <AppsContainer title={messages["sidebar.setting.branding"] as string}>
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
              permittedRole={[RoutePermittedRoleWrite.SubCategory]}
              onClick={() => navigate("/brand/create")}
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
            tableName="brand"
            tableData={Array.isArray(data) ? data : []}
            isOrderAction
            permittedRole={[RoutePermittedRoleWrite.SubCategory]}
            permittedDeleteRole={RoutePermittedRoleDelete.SubCategory}
            showRemove
            isStop={false}
            handleEdit={(item: any) => {
              navigate(`/brand/edit`, {
                state: { BrandProp: item }
              });
            }}
            handleRemove={(item: any) => {
              handleRemove(item.id);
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

export default BrandPage;
