import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import { ProductDataInterface } from "@crema/types/models/products/Products";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { Hidden } from "@mui/material";
import { useIntl } from "react-intl";
import ProductCellColumn from "./ProductCellColumn";

const ProductList = () => {
  const { messages } = useIntl();

  const orderData: ProductDataInterface[] = [
    {
      id: 1,
      name: "Sản phẩm 1",
      source: "Vũng tàu - Việt Nam",
      SKU: "SP-01",
      description: "Apple iPhone 11 Pro Max",
      price: (20000).toLocaleString(),
      category: "Bánh mì",
      status: "Đang sử dụng",
      subCategory: "Đồ ăn nhanh",
      unit: "Gói",
      img: "https://d11xfkb8em09wa.cloudfront.net/h6.png",
    },
  ];
  return (
    <AppsContainer title={messages["sidebar.ecommerce.products"] as string}>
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
              source: "",
              subCategory: "",
              category: "",
              status: "",
              note: "",
            }}
            customColumns={{
              name: {
                cell: (info) => <ProductCellColumn data={info.row.original} />,
              },
              status: {
                cell: (info) => {
                  return (
                    <BadgeCustom color={"#0A8A30"} value={info.getValue()} />
                  );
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
