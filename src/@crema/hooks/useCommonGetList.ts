import { dialogRef } from "@crema/components/AppConfirmDialog";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { checkPermission } from "@crema/helpers/RouteHelper";
import { PER_PAGE, PER_PAGE_ALL } from "@csm/constants/AppConstant";
import { Status } from "@csm/constants/AppEnums";
import { BaseListResponse } from "@csm/constants/AppInterfaces";
import { batch, useSignal } from "@preact/signals-react";
import axios, { CancelTokenSource } from "axios";
import { debounce } from "lodash";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { useIntl } from "react-intl";
import { deleteDataApi, postDataApi, useGetDataApi } from "./APIHooks";
import { useAuthUser } from "./AuthHooks";

const useCommonGetList = <T, D = T>({
  url,
  mapData,
  additionalParams = {},
  permittedRole,
  isGetAll,
  perPage
}: {
  url: string;
  mapData?: (item: T) => D;
  additionalParams?: Record<string, any>;
  permittedRole?: string[] | string;
  isGetAll?: boolean;
  perPage?: number;
}) => {
  const cancelToken = useRef<CancelTokenSource>();
  const { messages } = useIntl();
  const page = useSignal(0);
  const name = useSignal<string>(undefined);
  const category = useSignal<number>(undefined);
  const tag = useSignal<string[]>(undefined);
  const infoViewActionsContext = useInfoViewActionsContext();

  const { user } = useAuthUser();
  const hasPermission = useMemo(
    () => checkPermission(permittedRole, user?.role),
    [permittedRole, user?.role]
  );

  const getData = useCallback(() => {
    cancelToken.current?.cancel();
    cancelToken.current = axios.CancelToken.source();
    setQueryParams({
      page: page.value + 1,
      perPage: isGetAll ? PER_PAGE_ALL : (perPage ?? PER_PAGE),
      name: name.value,
      category_id: category.value >= 0 ? category.value : undefined,
      tag: tag.value || undefined,
      ...additionalParams
    });
  }, [
    page.value,
    category.value,
    name.value,
    JSON.stringify(additionalParams)
  ]);

  useEffect(() => {
    getData();
  }, [
    page.value,
    category.value,
    tag.value,
    name.value,
    JSON.stringify(additionalParams)
  ]);

  const handleRemove = async (id: string | number, urlOther?: string) => {
    if (!hasPermission) {
      infoViewActionsContext?.fetchError({
        message: "Bạn không có quyền thực hiện chức năng này",
        title: messages["common.error"] as string
      });
      return;
    }
    const resultConfirm = await dialogRef.current.show({
      title: messages["common.deteteConfirmTitle"] as string,
      iconSrc: "/src/assets/icon/question.png",
      negative: {
        text: messages["common.cancel"] as string
      },
      positive: {
        text: messages["common.delete"] as string
      },
      message: messages["common.deleteConfirm"] as string
    });
    if (!resultConfirm) return;
    await deleteDataApi(`${urlOther || url}/${id}`, infoViewActionsContext);
    getData();
  };

  const handleUpdateStatus = async (
    data: T,
    status: Status,
    urlOther?: string
  ) => {
    if (!hasPermission) {
      infoViewActionsContext?.fetchError({
        message: "Bạn không có quyền thực hiện chức năng này",
        title: messages["common.error"] as string
      });
      return;
    }
    await postDataApi(urlOther || initialUrl, infoViewActionsContext, {
      ...data,
      status
    });
    infoViewActionsContext?.showMessage({
      message: messages["common.updateSuccess"] as string,
      title: messages["common.success"] as string
    });
    getData();
  };

  const [{ apiData, initialUrl, loading }, { setQueryParams }] = useGetDataApi<
    BaseListResponse<T>
  >(
    url,
    {
      data: {
        items: [],
        total: 0
      }
    },
    false,
    false,
    undefined,
    cancelToken.current?.token
  );

  const handleSearch = useCallback(
    debounce(
      async (value: string) => {
        batch(() => {
          name.value = value;
          page.value = 0;
        });
      },
      200,
      { leading: false, trailing: true }
    ),
    []
  );

  const data: D[] = useMemo(
    () =>
      mapData
        ? apiData.data.items?.map(mapData)
        : (apiData.data.items as unknown as D[]),
    [apiData.data]
  );

  return {
    rawData: apiData.data?.items ?? [],
    data: data ?? [],
    total: apiData.data?.total ?? 0,
    page: page,
    initialUrl,
    loading,
    category,
    tag,
    handleSearch,
    getData,
    handleUpdateStatus,
    handleRemove,
    setQueryParams
  };
};

export default useCommonGetList;
