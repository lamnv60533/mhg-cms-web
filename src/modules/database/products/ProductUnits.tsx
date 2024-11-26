import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import {
  RoutePermittedRoleWrite,
  RoutePermittedRoleDelete
} from "@crema/constants/AppEnums";
import useUnit from "@crema/hooks/products/useUnit";
import ButtonAdd from "@csm/components/Button/ButtonAdd";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { Hidden, Link } from "@mui/material";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";

const ProductUnits = () => {
  const { messages } = useIntl();
  const { data, handleSearch, page, total, loading, handleRemove } = useUnit({
    permittedRole: [RoutePermittedRoleWrite.Unit]
  });
  const navigate = useNavigate();
  return (
    <AppsContainer title={messages["sidebar.data.unitsInfo"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            page.value = value;
          }}
          listLength={data.length}
          totalProducts={total}
          page={page.value}
          trailingButton={
            <ButtonAdd
              permittedRole={RoutePermittedRoleWrite.Unit}
              onClick={() => navigate("/products/unit/add")}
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
            tableName="unitList"
            tableData={data}
            defaultValue={{
              name: "",
              code: "",
              description: ""
            }}
            permittedRole={RoutePermittedRoleWrite.Unit}
            permittedDeleteRole={RoutePermittedRoleDelete.Unit}
            showRemove
            isOrderAction
            isStop={false}
            handleEdit={(item) => {
              navigate("/products/unit/edit", {
                state: {
                  selectedProd: item
                }
              });
            }}
            handleRemove={(item) => handleRemove(item.id)}
            customColumns={{
              unitName: {
                cell: (info) => (
                  <Link
                    sx={{
                      textDecoration: "none"
                    }}
                  >
                    {info.getValue()}
                  </Link>
                )
              }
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

export default ProductUnits;
