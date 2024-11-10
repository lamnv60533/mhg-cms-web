import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import AdminHeader from "@csm/components/AdminHeader";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import Container from "@csm/components/Container";
import CoreTable from "@csm/components/Table/CoreTable.tsx";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { Hidden } from "@mui/material";
import Box from "@mui/material/Box";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import ButtonAdd from "@csm/components/Button/ButtonAdd.tsx";
import React from "react";
import { useBanner } from "@crema/hooks/banner/useBanner.ts";
import { useSignal } from "@preact/signals-react";
import AddEditBanner from "@csm/containers/banner/addEditBanner.tsx";
import { subCategories } from "@csm/constants/AppInterfaces.ts";

const Banner = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const {
    users,
    userCount,
    page,
    rawUsers,
    banners,
    loading,
    handleRemove,
    handleUpdateStatus,
    handleSearch,
    onPageChange
  } = useBanner({
    permittedRole: [RoutePermittedRoleWrite.Image]
  });
  const isOpen = useSignal<boolean>(false);

  return (
    <Container
      title={messages["sidebar.banner"].toString()}
      titleStyle={{
        fontSize: 20
      }}
    >
      <AdminHeader
        page={page.value}
        pageCount={userCount}
        handlePageChange={onPageChange}
        createTitle={null}
        handleSearch={(event) => handleSearch(event.target.value)}
        permittedRole={[RoutePermittedRoleWrite.Image]}
        isExport={false}
        addButton={
          <ButtonAdd
            style={{
              marginLeft: "10px"
            }}
            permittedRole={RoutePermittedRoleWrite.Image}
            onClick={() => (isOpen.value = true)}
            title={messages["banner.addImage"].toString()}
          />
        }
      />

      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5
        }}
      >
        <CoreTable
          loading={loading}
          tableName="bannerList"
          tableData={banners.value}
          permittedRole={RoutePermittedRoleWrite.Image}
          isOrderAction
          // handleEdit={(_, index) =>
          //   navigate(EDIT_USER, { state: { item: rawUsers[index] } })
          // }
          // handleRemove={(item) => handleRemove(item.id)}
          // handleStop={(item, index) => {
          //   return handleUpdateStatus(
          //     rawUsers[index],
          //     mapStatus[item.status].oposite
          //   );
          // }}
          defaultValue={{
            name: "",
            kindFile: "",
            size: "",
            categories: [],
            url: "",
            status: Status.unknown,
            created_at: ""
          }}
          customColumns={{
            name: {
              cell: (info) => (
                <Box
                  sx={{
                    color: "primary.main",
                    display: "inline-block"
                  }}
                >
                  {info.getValue()}
                </Box>
              ), // Capitalize first letter of the column name
              enableSorting: false
            },
            status: {
              cell: (info) => {
                const value = mapStatus[info.getValue() as Status];
                return <BadgeCustom color={value?.color} value={value?.text} />;
              }
            },
            categories: {
              cell: (info) => {
                return (
                  <Box>
                    {(info.getValue() as subCategories[])
                      .map((item) => item.name)
                      .join(", ")}
                  </Box>
                );
              }
            }
          }}
        />
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={userCount}
          page={page.value}
          onPageChange={onPageChange}
        />
      </Hidden>
      <AddEditBanner isOpen={isOpen} />
    </Container>
  );
};

export default Banner;
