import { getFormattedDate } from "@crema/helpers/DateHelper.ts";
import useCommonGetList from "@crema/hooks/useCommonGetList.ts";
import { UserDataType, UserDataTypeInterface } from "@csm/types/UserApp.ts";
import { useSignal } from "@preact/signals-react";

export const useUserList = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const queryParam = useSignal<string>();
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
      email: queryParam.value,
      telephone_number: queryParam.value,
      isStaff: true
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

  const onPageChange = (event: any, value: number) => {
    page.value = value;
  };

  const handleSearch = (value: string) => {
    queryParam.value = value;
  };

  return {
    loading,
    users,
    userCount,
    page,
    rawUsers,
    handleRemove,
    handleUpdateStatus,
    handleSearch,
    onPageChange
  };
};
