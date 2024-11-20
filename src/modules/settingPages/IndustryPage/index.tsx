import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import { IndustryTableType } from "@crema/types/models/setting/Industry";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import { Hidden, Link, Box } from "@mui/material";
import { useIntl } from "react-intl";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import { useMemo } from "react";
import TableNested from "../components/TableNested";

interface SubCategory {
  id: number;
  async_id: string;
  name: string;
  created_by: string;
  created_date: string;
}

interface Category {
  id: number;
  async_id: string;
  name: string;
  created_by: string;
  created_date: string;
  sub_category: SubCategory[];
}

const IndustryPage = () => {
  const { messages } = useIntl();
  const {
    data: categoryData,
    total,
    loading,
    page,
    handleSearch
  } = useCommonGetList<Category, IndustryTableType>({
    url: "/category",
    mapData: (item) => {
      return {
        id: item.id,
        name: item?.name || "",
        level: "1",
        code: item?.async_id || "",
        value: item?.name || "",
        parent: "",
        note: "",
        suCategory: item?.sub_category || []
      };
    }
  });

  return (
    <AppsContainer title={messages["settings.industry.title"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            page.value = value;
          }}
          listLength={categoryData?.length}
          totalProducts={total}
          page={0}
        />
      </AppsHeader>
      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5
        }}
      >
        <AppTableContainer>
          <TableNested loading={loading} dataTable={categoryData}/>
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

export default IndustryPage;
