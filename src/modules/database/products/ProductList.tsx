import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import useProducts from "@crema/hooks/products/useProducts";
import { subCategories } from "@crema/hooks/useInit";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CommonMenuActions from "@csm/components/CommonMenuActions/CommonMenuActions";
import CoreTable from "@csm/components/Table/CoreTable";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { Hidden, Typography } from "@mui/material";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import ProductCellColumn from "./ProductCellColumn";

const ProductList = () => {
  const { messages } = useIntl();
  const {
    data: orderData,
    handleSearch,
    total,
    page,
    loading,
    rawData,
    handleSyncProduct,
    handleUpdateStatus
  } = useProducts({
    permittedRole: [RoutePermittedRoleWrite.Products]
  });
  const navigate = useNavigate();

  return (
    <AppsContainer title={messages["sidebar.ecommerce.products"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            page.value = value;
          }}
          listLength={orderData.length}
          totalProducts={total}
          page={page.value}
          trailingButton={
            <CommonMenuActions
              name={messages["common.syncData"] as string}
              options={subCategories.value.map((item) => ({
                name: item.name,
                value: item.id,
                onCLick: () => {
                  handleSyncProduct(item.id);
                }
              }))}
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
            tableName="productList"
            isOrderAction
            showRemove={false}
            tableData={orderData}
            handleEdit={(item) => {
              navigate(`/products/product-info/${item.id}`);
            }}
            handleStop={(item, index) => {
              handleUpdateStatus(
                { ...rawData[index], images: rawData[index].image },
                item.status === Status.active ? Status.inactive : Status.active
              );
            }}
            permittedRole={RoutePermittedRoleWrite.Products}
            defaultValue={{
              name: "",
              SKU: "",
              price: "",
              source: "",
              subCategory: "",
              category: "",
              status: Status.active,
              type: ""
            }}
            customColumns={{
              name: {
                cell: (info) => <ProductCellColumn data={info.row.original} />
              },
              status: {
                cell: (info) => {
                  const value =
                    mapStatus[(info.getValue() ?? Status.unknown) as Status];
                  return (
                    <BadgeCustom color={value?.color} value={value?.text} />
                  );
                }
              },
              price: {
                cell: (info) => {
                  return (
                    <Typography pr={5} width="100%" textAlign="center">
                      {info.row.original.price}
                    </Typography>
                  );
                }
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

export default ProductList;
