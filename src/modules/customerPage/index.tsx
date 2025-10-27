import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsPagination from "@crema/components/AppsPagination";
import AppTableContainer from "@crema/components/AppTableContainer";
import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import useCustomerZalo from "@crema/hooks/customer/useCustomerZalo";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import ButtonAdd from "@csm/components/Button/ButtonAdd";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CoreTable from "@csm/components/Table/CoreTable";
import { Box, Hidden, Tab, Tabs } from "@mui/material";
import { signal, useSignal } from "@preact/signals-react";
import React, { useMemo, useRef } from "react";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
export const activeTab = signal(0);

const CustomerPage = () => {
  const { messages } = useIntl();
  const accountName = useSignal<string>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    importDataAsync,
    loading: importLoading,
    downloadLoading,
    handleDownload
  } = useCustomerZalo();
  const tennant = useMemo(() => {
    return activeTab.value === 0
      ? "DUCTRI"
      : activeTab.value === 1
        ? "BMMHVN"
        : undefined;
  }, [activeTab.value]);

  const handleChangeTab = (event: React.SyntheticEvent, newValue: number) => {
    activeTab.value = newValue;
  };

  const { data, page, total, loading, getData } = useCommonGetList<any>({
    url: "/customer",
    perPage: 100,
    additionalParams: {
      account_name: accountName.value,
      misa_tenant: tennant,
      is_deleted: activeTab.value === 2 ? true : undefined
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
        country: item?.billing_country,
        province: item?.billing_province,
        district: item?.billing_district,
        ward: item?.billing_ward,
        street: item?.billing_street,
        address: item?.billing_address,
        id: item?.id,
        misa_tenant: item?.misa_tenant,
        rawData: item
      };
    },
    permittedRole: [RoutePermittedRoleWrite.GiftRedemption]
  });
  const handleSearch = (value: string) => {
    accountName.value = value;
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      try {
        await importDataAsync(file);

        // Clear reference to the file input
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      } catch (error) {
        console.error("Import failed:", error);
        // Modal will show the error
      }
    }
  };

  const navigate = useNavigate();
  return (
    <AppsContainer title={messages["sidebar.data.customer"] as string}>
      <AppsHeader>
        <CardTableHeader
          perPage={100}
          onSearch={handleSearch}
          onPageChange={(_, value: number) => {
            page.value = value;
          }}
          trailingButton={
            <Box>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                accept=".xlsx,.xls"
                onChange={handleFileChange}
              />
              <ButtonAdd
                style={{
                  marginRight: 8
                }}
                isIcon={false}
                title="Download"
                onClick={handleDownload}
                disabled={downloadLoading}
                permittedRole={RoutePermittedRoleWrite.Customer}
              />
              <ButtonAdd
                style={{
                  marginRight: 8,
                  backgroundColor: "#4CAF50",
                  borderColor: "#4CAF50"
                }}
                title="Import"
                onClick={() => fileInputRef.current?.click()}
                disabled={importLoading}
                permittedRole={RoutePermittedRoleWrite.Customer}
              />
              <ButtonAdd
                onClick={() => navigate("/customer/add")}
                permittedRole={RoutePermittedRoleWrite.Customer}
              />
            </Box>
          }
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
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={activeTab.value}
            onChange={handleChangeTab}
            aria-label="customer tabs"
          >
            <Tab label="Đức Trí" />
            <Tab label="BMMHVN" />
            <Tab label="Ngưng hoạt động" />
          </Tabs>
        </Box>
        <Box sx={{ paddingTop: 2.5 }}>
          <AppTableContainer>
            <CoreTable
              isOrderAction
              loading={loading}
              tableName="customer"
              showEdit={true}
              isStop={false}
              handleEdit={(row: any) => {
                navigate(`/customer/edit`, {
                  state: { customerProps: row.rawData }
                });
              }}
              showRemove={false}
              permittedRole={RoutePermittedRoleWrite.Customer}
              tableData={Array.isArray(data) ? data : []}
              defaultValue={{
                name: "",
                code: "",
                owner: "",
                unit: "",
                phone: "",
                country: "",
                province: "",
                district: "",
                ward: "",
                street: "",
                address: "",
                email: "",
                field: "",
                taxcode: "",
                type: "",
                industry: ""
              }}
            />
          </AppTableContainer>
        </Box>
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
