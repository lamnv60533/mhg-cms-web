import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import {
  RoutePermittedRoleWrite,
  RoutePermittedRoleDelete
} from "@crema/constants/AppEnums";
import { useBanner } from "@crema/hooks/banner/useBanner.ts";
import AdminHeader from "@csm/components/AdminHeader";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import ButtonAdd from "@csm/components/Button/ButtonAdd.tsx";
import Container from "@csm/components/Container";
import CoreTable from "@csm/components/Table/CoreTable.tsx";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import AddEditBanner from "@csm/containers/banner/addEditBanner.tsx";
import BannerCellColumn from "@csm/containers/banner/BannerCellColumn.tsx";
import { BannerType } from "@csm/types/UserApp.ts";
import { Hidden } from "@mui/material";
import { useSignal } from "@preact/signals-react";
import { useIntl } from "react-intl";

const Banner = () => {
  const { messages } = useIntl();
  const {
    bannerCount,
    page,
    rawBanner,
    banners,
    loading,
    getData,
    handleRemove,
    handleUpdateStatus,
    screenName,
    onPageChange
  } = useBanner({
    permittedRole: [
      RoutePermittedRoleWrite.Banner,
      RoutePermittedRoleDelete.Banner
    ]
  });
  const isOpen = useSignal<boolean>(false);
  const item = useSignal<BannerType>();

  return (
    <Container
      title={messages["sidebar.banner"].toString()}
      titleStyle={{
        fontSize: 20
      }}
    >
      <AdminHeader
        page={page.value}
        pageCount={bannerCount}
        handlePageChange={onPageChange}
        createTitle={null}
        handleSearch={(event) => (screenName.value = event.target.value)}
        permittedRole={[RoutePermittedRoleWrite.Banner]}
        isExport={false}
        addButton={
          <ButtonAdd
            style={{
              marginLeft: "10px"
            }}
            permittedRole={RoutePermittedRoleWrite.Banner}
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
          tableData={banners}
          permittedRole={RoutePermittedRoleWrite.Banner}
          permittedDeleteRole={RoutePermittedRoleDelete.Banner}
          showRemove
          isOrderAction
          handleEdit={(_, index) => {
            item.value = rawBanner[index];
            isOpen.value = true;
          }}
          handleRemove={(item) => handleRemove(item.id)}
          handleStop={(item, index) => {
            return handleUpdateStatus(
              rawBanner[index],
              mapStatus[item.status].oposite
            );
          }}
          defaultValue={{
            name: "",
            image_extension: "",
            image_size: "",
            categories: "",
            screen_name: "",
            status: Status.unknown,
            created_at: ""
          }}
          customColumns={{
            name: {
              cell: (info) => <BannerCellColumn data={info.row.original} />,
              enableSorting: false
            },
            status: {
              cell: (info) => {
                const value = mapStatus[info.getValue() as Status];
                return <BadgeCustom color={value?.color} value={value?.text} />;
              }
            }
          }}
        />
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={bannerCount}
          page={page.value}
          onPageChange={onPageChange}
        />
      </Hidden>
      <AddEditBanner isOpen={isOpen} getData={getData} item={item} />
    </Container>
  );
};

export default Banner;
