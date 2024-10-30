import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import useUnit from "@crema/hooks/products/useUnit";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { Hidden, Link } from "@mui/material";
import { useIntl } from "react-intl";

const ProductUnits = () => {
  const { messages } = useIntl();
  const { data, handleSearch, page, total, loading } = useUnit();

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
            tableData={data}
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
