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
    total: bannerCount,
    page,
    handleRemove,
    handleUpdateStatus
  } = useCommonGetList<BannerType, BannerList>({
    url: "/banner",
    mapData: (item) => {
      return {
        id: item.id,
        name: item.name,
        categories: item.sub_categories.map((item) => item.name).join(", "),
        url: item.screen_name,
        status: item.status as Status,
        images: item.link_url,
        created_at: getFormattedDate(item.created_at, "DD/MM/YYYY"),
        kindFile: "Hình ảnh",
        size: ""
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
    page,
    handleRemove,
    handleUpdateStatus,
    handleSearch,
    onPageChange
  };
};
