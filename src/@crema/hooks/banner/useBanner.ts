import useCommonGetList from "@crema/hooks/useCommonGetList.ts";
import { BannerType, BannerList } from "@csm/types/UserApp.ts";
import { useSignal } from "@preact/signals-react";
import { Status } from "@csm/constants/AppEnums.ts";
import { getFormattedDate } from "@crema/helpers/DateHelper.ts";

export const useBanner = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const email = useSignal<string>();
  const {
    loading,
    data: banners,
    rawData: rawBanner,
    total: bannerCount,
    page,
    handleRemove,
    handleUpdateStatus,
    getData
  } = useCommonGetList<BannerType, BannerList>({
    url: "/banner",
    mapData: (item) => {
      return {
        id: item.id,
        name: item.name,
        image_extension: item.image_extension,
        image_size: item.image_size,
        categories: item.sub_categories.map((item) => item.name).join(", "),
        link_url: item.link_url,
        status: item.status as Status,
        image_url: item.image_url,
        created_at: getFormattedDate(item.created_at, "DD/MM/YYYY")
      };
    },
    permittedRole
  });

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  const handleSearch = (value: string) => {
    email.value = value;
  };

  return {
    loading,
    banners,
    bannerCount,
    rawBanner,
    page,
    getData,
    handleRemove,
    handleUpdateStatus,
    handleSearch,
    onPageChange
  };
};
