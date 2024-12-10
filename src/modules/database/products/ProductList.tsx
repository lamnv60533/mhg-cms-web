import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import useProducts from "@crema/hooks/products/useProducts";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import ButtonRound from "@csm/components/Button/ButtonRound";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { Hidden, Typography } from "@mui/material";
import { UploadSimple } from "@phosphor-icons/react/dist/ssr";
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
    handleUpdateStatus
  } = useProducts({
    permittedRole: [RoutePermittedRoleWrite.Products]
  });
  const navigate = useNavigate();

  const infoViewContext = useInfoViewActionsContext();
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
            <ButtonRound
              onClick={() => {
                infoViewContext.fetchError({
                  message: "Tính năng đang được phát triển"
                });
                //
              }}
            >
              <UploadSimple width={20} height={20} />
              <Typography ml={"8px"} mt="-2px">
                {messages["common.insertData"] as string}
              </Typography>
            </ButtonRound>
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
