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
  title?: string;
}

export const handleUploadImage = async (
  imageFile: Blob,
  viewContext: InfoViewActions,
  imageName?: string
) => {
  const formData = new FormData();
  formData.append("file", imageFile);

  try {
    const data = await uploadDataApi<{
      data: ImageData;
    }>(`utility/upload`, viewContext, formData);
    return {
      data: {
        url: data?.data?.url,
        title: imageName ?? data?.data?.url?.split("/")?.pop()?.split(".")?.[0]
      }
    };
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

export const getFileSize = (size: number) => {
  if (size === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(size) / Math.log(k));
  return parseFloat((size / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

export const joinStringOrArray = (
  value?: string | string[],
  separator = ", "
) => {
  if (!value) return "";
  if (Array.isArray(value)) {
    return value.join(separator);
  }
  return value;
};
