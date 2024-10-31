import { clientId } from "@crema/constants/AppConst";
import { InfoViewActions } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { uploadDataApi } from "@crema/hooks/APIHooks";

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

export const handleUploadImage = async (
  imageFile: Blob,
  viewContext: InfoViewActions
) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  try {
    // TBD Upload to mock sever waiting BE
    return await uploadDataApi(
      "https://api.imgur.com/3/image",
      viewContext,
      formData,
      true,
      null,
      false,
      {
        Authorization: `Client-ID ${clientId}`,
      }
    );
  } catch (error) {
    return {};
  }
};
