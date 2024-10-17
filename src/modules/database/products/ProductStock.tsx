import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import useProducts from "@crema/hooks/products/useProducts";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { Hidden } from "@mui/material";
import { useIntl } from "react-intl";
import ProductCellColumn from "./ProductCellColumn";

const ProductStock = () => {
  const { messages } = useIntl();

  const { data: orderData } = useProducts();

  return (
    <AppsContainer title={messages["sidebar.data.productStock"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={function (e: string): void {
            throw new Error("Function not implemented.");
          }}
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
              stockNumber: "",
              unit: "",
              category: "",
              subCategory: "",
              note: "",
            }}
            customColumns={{
              name: {
                cell: (info) => <ProductCellColumn data={info.row.original} />,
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

export default ProductStock;
