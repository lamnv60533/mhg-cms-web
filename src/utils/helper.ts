import { clientId } from "@crema/constants/AppConst";
import { InfoViewActions } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { uploadDataApi } from "@crema/hooks/APIHooks";
import dayjs from "dayjs";

export const getYouTubeVideoId = (url: string) => {
  const regex =
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/\n\s]+\/\S+\/|(?:v|embed|e)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

export const getThumbnailImg = (url: string) => {
  return url
    ? `https://img.youtube.com/vi/${getYouTubeVideoId(url)}/hqdefault.jpg`
    : undefined;
};

interface ImageData {
  url?: string;
  thumbUrl?: string;
  title?: string;
}

export const handleUploadImage = async (
  imageFile: Blob,
  viewContext: InfoViewActions
) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  try {
    // TBD Upload to mock sever waiting BE
    return await uploadDataApi<{
      data: ImageData;
    }>(`https://api.imgbb.com/1/upload?key=${clientId}`, viewContext, formData);
  } catch (error) {
    return { data: {} } as {
      data: ImageData;
    };
  }
};

export const stringToNumber = (value: string) => {
  return Number(value.replace(/[^\d.-]/g, ""));
};

export const getTodayLastDay = () => {
  const today = dayjs();
  const lastDayOfMonth = today.endOf("month");

  return {
    today: today.format("YYYY-MM-DD"),
    lastDayOfMonth: lastDayOfMonth.format("YYYY-MM-DD")
  };
};
