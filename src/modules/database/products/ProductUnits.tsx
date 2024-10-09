import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import { FilterDataType } from "@crema/types/models/ecommerce/EcommerceApp";
import { ProductDataInterface } from "@crema/types/models/products/Products";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { Hidden, Link } from "@mui/material";
import { useState } from "react";
import { useIntl } from "react-intl";

const ProductUnits = () => {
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
      unitName: "Gói",
      unitCode: "GOI",
      description: "Đơn vị dùng để giao dịch",
    },
  ];
  return (
    <AppsContainer title={messages["sidebar.data.unitsInfo"] as string}>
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
              unitName: "",
              unitCode: "",
              description: "",
            }}
            customColumns={{
              unitName: {
                cell: (info) => (
                  <Link
                    sx={{
                      textDecoration: "none",
                    }}
                  >
                    {info.getValue()}
                  </Link>
                ),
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

export default ProductUnits;
