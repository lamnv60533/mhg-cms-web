import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import useProducts from "@crema/hooks/products/useProducts";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { Hidden } from "@mui/material";
import { useIntl } from "react-intl";
import ProductCellColumn from "./ProductCellColumn";

const ProductList = () => {
  const { messages } = useIntl();
  const { data: orderData, handleSearch } = useProducts();

  return (
    <AppsContainer title={messages["sidebar.ecommerce.products"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={function (event: any, value: number): void {
            throw new Error("Function not implemented.");
          }}
          listLength={orderData.length}
          totalProducts={1}
          page={0}
        />
      </AppsHeader>
      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5,
        }}
      >
        <AppTableContainer>
          <CoreTable
            tableName="productList"
            tableData={orderData}
            defaultValue={{
              name: "",
              SKU: "",
              source: "",
              subCategory: "",
              category: "",
              status: Status.active,
              note: "",
            }}
            customColumns={{
              name: {
                cell: (info) => <ProductCellColumn data={info.row.original} />,
              },
              status: {
                cell: (info) => {
                  const value = mapStatus[info.getValue() as Status];
                  return <BadgeCustom color={value.color} value={value.text} />;
                },
              },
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
