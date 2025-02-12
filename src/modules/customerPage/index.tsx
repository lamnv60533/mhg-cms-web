import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { Hidden } from "@mui/material";
import { useSignal } from "@preact/signals-react";
import { useIntl } from "react-intl";

const CustomerPage = () => {
  const { messages } = useIntl();
  const accountName = useSignal<string>();
  const { data, page, total, loading } = useCommonGetList<any>({
    url: "/customer",
    additionalParams: {
      account_name: accountName.value
    },
    mapData: (item) => {
      return {
        name: item?.account_name,
        code: item?.account_number,
        sortName: item?.account_short_name,
        owner: item?.owner_name,
        unit: item?.organization_unit_name,
        kind: item?.account_type,
        category: item?.custom_field57,
        phone: item?.office_tel,
        email: item?.office_email,
        taxcode: item?.tax_code,
        type: item?.business_type,
        industry: item?.sector_name,
        field: item?.industry,
        country: item?.shipping_country,
        province: item?.shipping_province,
        district: item?.shipping_district,
        ward: item?.shipping_ward,
        street: item?.shipping_street,
        address: item?.shipping_address
      };
    },
    permittedRole: [RoutePermittedRoleWrite.GiftRedemption]
  });
  const handleSearch = (value: string) => {
    accountName.value = value;
  };
  return (
    <AppsContainer title={messages["sidebar.data.customer"] as string}>
      <AppsHeader>
        <CardTableHeader
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            page.value = value;
          }}
          listLength={data?.length}
          totalProducts={total}
          page={page.value}
        />
      </AppsHeader>
      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5
        }}
      >
        <AppTableContainer>
          <CoreTable
            loading={loading}
            tableName="customer"
            permittedRole={RoutePermittedRoleWrite.Customer}
            tableData={Array.isArray(data) ? data : []}
            defaultValue={{
              name: "",
              code: "",
              sortName: "",
              owner: "",
              unit: "",
              kind: "",
              category: "",
              phone: "",
              email: "",
              taxcode: "",
              type: "",
              industry: "",
              field: "",
              country: "",
              province: "",
              district: "",
              ward: "",
              street: "",
              address: ""
            }}
          />
        </AppTableContainer>
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={total}
          page={page.value}
          onPageChange={(event: any, value: number) => {
            page.value = value;
          }}
        />
      </Hidden>
    </AppsContainer>
  );
};

export default CustomerPage;
