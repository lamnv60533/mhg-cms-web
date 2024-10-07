import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import {
  FilterDataType,
  RecentOrdersType,
} from "@crema/types/models/ecommerce/EcommerceApp";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import { Hidden, Table, TableBody, TableHead } from "@mui/material";
import { useState } from "react";
import { useIntl } from "react-intl";
import TableItem from "../../ecommerce/Orders/OrderTable/TableItem";
import TableHeading from "../../invoice/InvoiceTable/TableHeading";

const ProductList = () => {
  const { messages } = useIntl();
  const [filterData, setFilterData] = useState<FilterDataType>({
    title: "",
    brand: [],
    ideaFor: [],
    discount: [],
    color: [],
    rating: [],
  });
  const orderData: RecentOrdersType[] = [
    {
      id: "1",
      customer: "John Doe",
      product: "Apple iPhone 11 Pro Max",
      date: "2023-10-01",
      status: "Delivered",
      price: "1,099",
      paymentType: "",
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
          list={orderData}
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
          <Table stickyHeader className="table">
            <TableHead>
              <TableHeading />
            </TableHead>
            <TableBody>
              {orderData.map((data: RecentOrdersType) => (
                <TableItem data={data} key={data.id} />
              ))}
            </TableBody>
          </Table>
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
