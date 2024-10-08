import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import { FilterDataType } from "@crema/types/models/ecommerce/EcommerceApp";
import {
  Category,
  ProductDataInterface,
} from "@crema/types/models/products/Products";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { Box, Hidden, Link } from "@mui/material";
import { useState } from "react";
import { useIntl } from "react-intl";

const ProductStock = () => {
  const { messages } = useIntl();
  const [filterData, setFilterData] = useState<FilterDataType>({
    title: "",
    brand: [],
    ideaFor: [],
    discount: [],
    color: [],
    rating: [],
  });
  const orderData: ProductDataInterface[] = [
    {
      id: 1,
      name: "Sản phẩm 1",
      stockNumber: "123456",
      SKU: "SP-01",
      description: "Apple iPhone 11 Pro Max",
      price: (20000).toLocaleString(),
      category: Category.BanhMi,
      subCategory: "Đồ ăn nhanh",
      unit: "Gói",
    },
  ];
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
          viewType={""}
          listLength={orderData.length}
          totalProducts={1}
          page={0}
          setViewType={function (data: string): void {
            throw new Error("Function not implemented.");
          }}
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
              category: Category.BanhMi,
              subCategory: "",
              note: "",
            }}
            customColumns={{
              name: {
                cell: (info) => (
                  <Box
                    display="flex"
                    alignItems="center"
                    sx={{
                      cursor: "pointer",
                    }}
                  >
                    <img
                      width={43}
                      src={"https://d11xfkb8em09wa.cloudfront.net/h5.png"}
                      alt="Product"
                    />
                    <Link
                      sx={{
                        textDecoration: "none",
                      }}
                    >
                      {info.getValue()}
                    </Link>
                  </Box>
                ), // Capitalize first letter of the column name
                enableSorting: true,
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
