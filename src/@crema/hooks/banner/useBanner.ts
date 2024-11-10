import { getFormattedDate } from "@crema/helpers/DateHelper.ts";
import useCommonGetList from "@crema/hooks/useCommonGetList.ts";
import {
  UserDataType,
  UserDataTypeInterface,
  BannerList
} from "@csm/types/UserApp.ts";
import { useSignal } from "@preact/signals-react";
import { Status } from "@csm/constants/AppEnums.ts";
import dayjs from "dayjs";

export const useBanner = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const email = useSignal<string>();
  const {
    loading,
    rawData: rawUsers,
    data: users,
    total: userCount,
    page,
    handleRemove,
    handleUpdateStatus
  } = useCommonGetList<UserDataType, UserDataTypeInterface>({
    url: "/users",
    additionalParams: {
      email: email.value
    },
    mapData: (item) => {
      return {
        id: item.id,
        fullName: `${item.surname} ${item.name}`,
        userName: item.user_name,
        email: item.email,
        phoneNumber: item.telephone_number,
        birthDay: getFormattedDate(item.date_of_birth, "DD/MM/YYYY"),
        role: item.role.map((item) => item.name).join(", "),
        status: item.status,
        creator: item.created_by,
        creationDate: getFormattedDate(item.created_at, "DD/MM/YYYY")
      };
    },
    permittedRole
  });
  const banners = useSignal<BannerList[]>([
    {
      name: "string",
      categories: [
        {
          id: 1,
          async_id: "SubCategory001",
          name: "Gà trái đất",
          created_by: "string",
          created_date: "2024-11-02T12:10:44.627Z",
          categoryId: 1,
          campainsId: 123,
          category: {
            id: 1,
            async_id: "Category001",
            name: "Đồ ăn nhanh",
            created_by: "string",
            created_date: "2024-11-03T02:34:22.653Z"
          }
        }
      ],
      url: "string",
      status: Status.active,
      images: ["test"],
      created_at: getFormattedDate(dayjs(), "DD/MM/YYYY"),
      kindFile: "Hình ảnh",
      size: "1,200 KB"
    }
  ]);

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  const handleSearch = (value: string) => {
    email.value = value;
  };

  return {
    loading,
    users,
    banners,
    userCount,
    page,
    rawUsers,
    handleRemove,
    handleUpdateStatus,
    handleSearch,
    onPageChange
  };
};
