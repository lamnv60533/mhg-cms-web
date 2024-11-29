import { useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import mahaiIcon from "/assets/images/mahaiIcon.svg";
import { Status, NotificationType } from "@csm/constants/AppEnums.ts";
import dayjs from "dayjs";
import { useEffect } from "react";
import { useSignal } from "@preact/signals-react";
import { getDataApi, postDataApi } from "@crema/hooks/APIHooks.tsx";
import {
  BaseResponse,
  TrainingItem,
  BaseListResponse,
  CampaignItem
} from "@csm/constants/AppInterfaces.ts";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { ProvinceType, NotifyDataType } from "@csm/types/UserApp.ts";
import { useDebounce } from "@crema/hooks/useDebounce.ts";
import { flatten } from "lodash";
import { handleUploadImage } from "../../../utils/helper";
import { NOTIFICATION_MANUAL } from "@csm/constants/AppConstant.ts";

export const useNotifyManualAdd = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { item }: { item: NotifyDataType } = location?.state ?? {};
  const methods = useForm({
    defaultValues: {
      id: item?.id ?? null,
      title: item?.title ?? "Your Order was picked up 😘 ",
      location: {
        ward: item?.location?.ward ?? [],
        district: item?.location?.district ?? [],
        province: item?.location?.province ?? []
      },
      sub_categories: item?.sub_categories ?? [],
      summaryContent:
        item?.summary_content ??
        "We wish you a lot of fun with your order!\n" +
          "Were you satisfied? Feel free to leave us a review. \n" +
          "Thank you 💖💖 ",
      content:
        item?.content ??
        "We wish you a lot of fun with your order!\n" +
          "Were you satisfied? Feel free to leave us a review.\n" +
          " Pls..........................................\n" +
          "Thank you 💖💖 ",
      status: item?.status ?? Status.active,
      imageIcon: item?.data ?? mahaiIcon,
      destination_url: item?.destination_url ?? "",
      type: item?.type ?? NotificationType.OrderCreatedEvent,
      typeId: "",
      is_start_now: item?.is_start_now ?? false,
      scheduleSendNotify: item?.start_date?.map((item) => ({
        start_date: dayjs(item).toJSON(),
        start_time: dayjs(item)
      })) ?? [
        {
          start_date: dayjs(new Date()).toJSON(),
          start_time: dayjs(new Date()).startOf("hour")
        }
      ]
    }
  });
  const selectedProvinces = useDebounce(
    methods.watch("location.province") as string[],
    400
  ) as string[];
  const selectedDistricts = useDebounce(
    methods.watch("location.district") as string[],
    400
  ) as string[];
  const infoViewActionsContext = useInfoViewActionsContext();
  const provinces = useSignal<ProvinceType[]>([]);
  const districts = useSignal<ProvinceType[]>([]);
  const wards = useSignal<ProvinceType[]>([]);
  const campaignData = useSignal<TrainingItem[]>();
  const imageFile = useSignal<Blob>();
  const typeId = methods.watch("typeId");
  const notificationType = methods.watch("type");
  const destinationUrl = methods.watch("destination_url");

  const getProvince = async () => {
    const province = await getDataApi<BaseResponse<ProvinceType[]>>(
      "/utility/geo/provinces",
      infoViewActionsContext,
      {},
      true
    );
    provinces.value = province.data;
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
          `${dayjs(item.start_date).format("YYYY-MM-DD")} ${dayjs(item.start_time).format("HH:mm")}`
        ).toDate();
      }),
      // start_time: getFormattedDate(
      //   data.scheduleSendNotify[0].start_time,
      //   "HH:mm"
      // ),
      // end_date: "2024-11-20T15:09:24.527Z",
      // end_time: "string",
      is_start_now: data.is_start_now ?? false,
      summary_content: data.summaryContent,
      data: imageUrl,
      content: data.content,
      status: data.status,
      createdAt: dayjs().toJSON(),
      destination_url: destinationUrl
    });
    navigate(NOTIFICATION_MANUAL);
  };

  const getDistrict = () => {
    const promises = [];
    selectedProvinces.forEach((item) => {
      promises.push(
        getDataApi<BaseResponse<ProvinceType[]>>(
          "/utility/geo/districts",
          infoViewActionsContext,
          {
            province_name: item
          },
          true
        )
      );
    });

    Promise.all(promises).then((res) => {
      districts.value = flatten(
        res.map((item) => {
          return item.data;
        })
      );
    });
  };

  const getWard = () => {
    const promises = [];
    selectedDistricts.forEach((item) => {
      promises.push(
        getDataApi<BaseResponse<ProvinceType[]>>(
          "/utility/geo/communes",
          infoViewActionsContext,
          {
            districts_name: item
          },
          true
        )
      );
    });

    Promise.all(promises).then((res) => {
      wards.value = flatten(
        res.map((item) => {
          return item.data;
        })
      );
    });
  };

  const getTrainingASurvey = async () => {
    const res = await getDataApi<BaseListResponse<CampaignItem>>(
      "/campaigns",
      infoViewActionsContext
    );
    campaignData.value = res.data.items.map((item) => item.training);
  };

  useEffect(() => {
    methods.setValue(
      "destination_url",
      typeId ? `/training?training_id=${typeId}}` : ""
    );
  }, [typeId]);

  useEffect(() => {
    if (selectedProvinces.length) {
      getDistrict();
    } else {
      districts.value = [];
    }

    if (selectedDistricts.length) {
      getWard();
    } else {
      wards.value = [];
    }
  }, [selectedProvinces.length, selectedDistricts.length]);

  useEffect(() => {
    getProvince();
    getTrainingASurvey();
  }, []);

  return {
    methods,
    provinces,
    districts,
    wards,
    imageFile,
    campaignData,
    notificationType,
    typeId,
    handleBack,
    onSubmit
  };
};
