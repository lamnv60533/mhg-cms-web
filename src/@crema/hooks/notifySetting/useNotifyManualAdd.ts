import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { getDataApi, postDataApi } from "@crema/hooks/APIHooks.tsx";
import { NOTIFICATION_MANUAL } from "@csm/constants/AppConstant.ts";
import { NotificationType, Status } from "@csm/constants/AppEnums.ts";
import {
  BaseListResponse,
  BaseResponse,
  CampaignItem
} from "@csm/constants/AppInterfaces.ts";
import { Area, NotifyDataType } from "@csm/types/UserApp.ts";
import { useSignal } from "@preact/signals-react";
import dayjs from "dayjs";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { handleUploadImage } from "../../../utils/helper";
import uploadIcon from "/assets/images/Image.svg";

export const useNotifyManualAdd = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { item }: { item: NotifyDataType } = location?.state ?? {};
  const methods = useForm({
    defaultValues: {
      id: item?.id ?? null,
      title: item?.title ?? "",
      location: {
        province: item?.location?.province ?? []
      },
      sub_categories: item?.sub_categories.map((item) => item.id) ?? [],
      summaryContent: item?.summary_content ?? "",
      content: item?.summary_content ?? "",
      status: item?.status ?? Status.active,
      imageIcon: item?.data?.image_url ?? uploadIcon,
      destination_url: item?.destination_url ?? "",
      type: item?.type ?? null,
      campaignId: "",
      is_start_now: item?.is_start_now ?? false,
      scheduleSendNotify: item?.start_date?.map((item) => ({
        start_date: dayjs(item).toJSON(),
        start_time: dayjs(item)
      })) ?? [
        {
          start_date: dayjs(new Date()).toJSON(),
          start_time: dayjs(new Date()).add(1, "hour")
        }
      ]
    }
  });

  const infoViewActionsContext = useInfoViewActionsContext();

  const areas = useSignal<Area>();
  const campaignData = useSignal<CampaignItem[]>([]);
  const imageFile = useSignal<Blob>();
  const campaignId = methods.watch("campaignId");
  const notificationType = methods.watch("type");
  const getAreas = async () => {
    const res = await getDataApi<BaseResponse<Area>>(
      "/utility/geo/group-district",
      infoViewActionsContext
    );
    areas.value = res.data;
  };

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = async (data) => {
    let imageUrl =
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN-D_rHQbbI41ppqh0ZzXjpTOstHxP4G5rkQ&s";
    if (imageFile.value) {
      // TBD upload to imgur sever waiting BE
      const imageRes = (await handleUploadImage(
        imageFile.value,
        infoViewActionsContext
      )) as BaseResponse<{
        url: string;
      }>;
      imageUrl = imageRes.data.url;
    }

    await postDataApi<null>("/notification-master", infoViewActionsContext, {
      id: data.id ?? undefined,
      title: data.title,
      type: data.type,
      location: data.location,
      start_date: data.scheduleSendNotify.map((item) => {
        return dayjs(
          `${dayjs(item.start_date).format("YYYY-MM-DD")} ${data.is_start_now ? dayjs().startOf("hour").format("HH:mm") : dayjs(item.start_time).format("HH:mm")}`
        ).toDate();
      }),
      sub_categories: data.sub_categories.map((item) => ({
        id: item
      })),
      is_start_now: data.is_start_now ?? false,
      content: data.content,
      destination_url: data.destination_url ?? "",
      data: {
        destination_url: data.destination_url ?? "",
        image_url: imageUrl
      },
      summary_content: data.summaryContent,
      status: data.status,
      createdAt: dayjs().toJSON()
    });
    navigate(NOTIFICATION_MANUAL);
  };

  const getTrainingASurvey = async () => {
    const res = await getDataApi<BaseListResponse<CampaignItem>>(
      "/campaigns",
      infoViewActionsContext
    );
    campaignData.value = res.data.items.filter(
      (item) => item.status === Status.active
    );

    if (
      item &&
      item.type === NotificationType.CampaignEvent &&
      item.destination_url
    ) {
      const _campaignId = item.destination_url.split("_id=")?.[1];

      const campaignItem = campaignData.value?.find(
        (item) => item.id === _campaignId
      );
      methods.setValue(
        "destination_url",
        campaignItem
          ? `/${campaignItem.type}?${campaignItem.type}_id=${_campaignId}`
          : ""
      );

      methods.setValue("campaignId", _campaignId);
    }
  };
  useEffect(() => {
    if (!campaignData.value.length) return;
    const campaignItem = campaignData.value?.find(
      (item) => item.id === campaignId
    );

    methods.setValue(
      "destination_url",
      campaignItem
        ? `/${campaignItem.type}?${campaignItem.type}_id=${campaignId}`
        : ""
    );
  }, [campaignId]);

  useEffect(() => {
    getAreas();
    getTrainingASurvey();
  }, []);

  return {
    methods,
    areas,
    imageFile,
    campaignData,
    notificationType,
    campaignId,
    item,
    handleBack,
    onSubmit
  };
};
