import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import { IndustryTableType } from "@crema/types/models/setting/Industry";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { Hidden, Link, Box } from "@mui/material";
import { useIntl } from "react-intl";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import { useMemo } from "react";
import CustomTable from "@csm/components/CustomTable/CustomTable";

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
        name: item.name,
        level: "1",
        code: item.async_id,
        value: item.name,
        parent: "",
        note: "",
        suCategory: item.sub_category
      };
    }
  });

  const formattedData = useMemo(() => {
    const formattedDataArray = [];

    categoryData.forEach((category) => {
      formattedDataArray.push({
        name: category.name,
        level: "1",
        code: category.code,
        value: category.name,
        parent: "",
        note: ""
      });

      category.suCategory.forEach((sub) => {
        formattedDataArray.push({
          name: sub.name,
          level: "2",
          code: sub.async_id,
          value: sub.name,
          parent: category.name,
          note: ""
        });
      });
    });

    return formattedDataArray;
  }, [categoryData]);

  const getSubCategories = (categoryId: number) => {
    return categoryData.filter((cate) => cate.id === categoryId)[0];
  };

  const customColumns = {
    name: {
      cell: (info) => (
        <Link
          sx={{
            textDecoration: "none"
          }}
        >
          {info.getValue()}
        </Link>
      )
    },
    suCategory: {
      cell: (info) => {
        const categoryId = info.row.original.id;
        const subCategoryData = getSubCategories(categoryId);

        return (
          <table>
            <tbody>
              {subCategoryData?.suCategory.map((subCategory) => (
                <tr key={subCategory.id}>
                  <td>{subCategory.name}</td>
                  <td>2</td>
                  <td>{subCategory.async_id}</td>
                  <td>{info.row.original.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );
      }
    }
  };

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
          <CustomTable />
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
