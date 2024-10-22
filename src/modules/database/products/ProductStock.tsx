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

  const { data: orderData, handleSearch, total, page, loading } = useProducts();
  return (
    <AppsContainer title={messages["sidebar.data.productStock"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            page.value = value;
          }}
          listLength={orderData.length}
          totalProducts={total}
          page={page.value}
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
            loading={loading}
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
