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
import { flatten, isNull } from "lodash";
import { handleUploadImage } from "../../../utils/helper";
import { NOTIFICATION_MANUAL } from "@csm/constants/AppConstant.ts";
import { SurveyInfoTable } from "@csm/types/survey/SurveyType.ts";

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
      sub_categories: item?.sub_categories.map((item) => item.id) ?? [],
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
      imageIcon: item?.data?.image_url ?? mahaiIcon,
      destination_url: item?.destination_url ?? "",
      type: item?.type ?? NotificationType.OrderCreatedEvent,
      campaignId: "",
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
  const selectedWard = methods.watch("location.ward");
  const infoViewActionsContext = useInfoViewActionsContext();
  const provinces = useSignal<ProvinceType[]>([]);
  const districts = useSignal<ProvinceType[]>([]);
  const wards = useSignal<ProvinceType[]>([]);
  const campaignData = useSignal<(TrainingItem | SurveyInfoTable)[]>([]);
  const imageFile = useSignal<Blob>();
  const campaignId = methods.watch("campaignId");
  const notificationType = methods.watch("type");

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

  const handleReSelectLocation = (
    data: ProvinceType[],
    defaultData: string[]
  ) => {
    const _selectedLocation = [];
    data.forEach((item) => {
      if (defaultData.includes(item.name)) {
        _selectedLocation.push(item.name);
      }
    });
    if (_selectedLocation.length !== defaultData.length) {
      return _selectedLocation;
    }
    return null;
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
      const _selectedDistricts = handleReSelectLocation(
        districts.value,
        selectedDistricts
      );
      if (!isNull(_selectedDistricts)) {
        methods.setValue("location.district", _selectedDistricts);
      }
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
      const _selectedWards = handleReSelectLocation(wards.value, selectedWard);
      if (!isNull(_selectedWards)) {
        methods.setValue("location.ward", _selectedWards);
      }
    });
  };

  const getTrainingASurvey = async () => {
    const res = await getDataApi<BaseListResponse<CampaignItem>>(
      "/campaigns",
      infoViewActionsContext
    );
    campaignData.value = [
      ...res.data.items.map((item) =>
        item.training
          ? {
              ...item.training,
              type: "training"
            }
          : null
      ),
      ...res.data.items.map((item) =>
        item.survey ? { ...item.survey, type: "survey" } : null
      )
    ].filter(Boolean);

    if (
      item &&
      item.type === NotificationType.CampaignEvent &&
      item.destination_url
    ) {
      const _campaignId = item.destination_url.split("_id=")?.[1];

      const campaignItem = campaignData.value?.find(
        (item) => item.id === _campaignId
      ) as TrainingItem & SurveyInfoTable;

      methods.setValue(
        "destination_url",
        campaignItem
          ? `${campaignItem.type}?${campaignItem.type}_id=${_campaignId}`
          : ""
      );

      methods.setValue("campaignId", _campaignId);
    }
  };
  useEffect(() => {
    if (!campaignData.value.length) return;
    const campaignItem = campaignData.value?.find(
      (item) => item.id === campaignId
    ) as TrainingItem & SurveyInfoTable;

    methods.setValue(
      "destination_url",
      campaignItem
        ? `${campaignItem.type}?${campaignItem.type}_id=${campaignId}`
        : ""
    );
  }, [campaignId]);

  useEffect(() => {
    if (selectedProvinces.length) {
      getDistrict();
    } else {
      districts.value = [];
      methods.setValue("location.district", []);
    }

    if (selectedDistricts.length) {
      getWard();
    } else {
      wards.value = [];
      methods.setValue("location.ward", []);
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
    campaignId,
    item,
    handleBack,
    onSubmit
  };
};
