import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import ImageCrop from "@csm/components/ImageCrop";
import ImageSlider from "@csm/components/ImageSlider";
import { Box, Button } from "@mui/material";
import { SxProps } from "@mui/system";
import { Signal, useSignal } from "@preact/signals-react";
import { cloneDeep, isEmpty, isNull } from "lodash";
import { useEffect } from "react";
import "react-image-crop/dist/ReactCrop.css";
import { useIntl } from "react-intl";
import { maxSizeImage } from "../../../utils/constant";
import defaultIcon from "/assets/images/Profile.svg";
import uploadIcon from "/assets/images/UploadSimple.svg";

type Props = {
  defaultSrc?: string;
  defaultImg?: string;
  tempImageList?: Signal<
    {
      images?: string;
      blobs?: Blob;
      url?: string;
      title?: string;
    }[]
  >;
  onChanged?: (file?: Blob | Blob[]) => void;
};
const ImageUploadProduct = ({
  defaultSrc,
  tempImageList,
  defaultImg
}: Props & SxProps) => {
  const { fetchError } = useInfoViewActionsContext();

  const selectedImage = useSignal<string>(defaultSrc ?? defaultIcon);
  const openCrop = useSignal<boolean>(false);
  const imageCrop = useSignal<string>();
  const imageIndex = useSignal<number>(0);
  // Handle file upload
  const handleImageChange = (event) => {
    // console.log("event", event);
    const file = event.target.files[0];
    openCrop.value = true;
    imageCrop.value = URL.createObjectURL(file);
    return;
  };

  const onCrop = (blob) => {
    setTimeout(() => {
      if (blob) {
        const file = new File([blob], new Date().getTime().toString(), {
          type: blob.type
        });

        if (file.size <= maxSizeImage) {
          tempImageList.value = [
            ...tempImageList.value,
            {
              images: URL.createObjectURL(file),
              blobs: file
            }
          ];
          imageIndex.value = tempImageList.value.length;
        } else {
          fetchError({
            message: formatMessage(
              { id: "error.imageSize" },
              { value: `${maxSizeImage / 1024}KB` }
            )
          });
        }
      }
    }, 0);
  };

  useEffect(() => {
    selectedImage.value =
      !isNull(defaultSrc) && !isEmpty(defaultSrc) ? defaultSrc : defaultIcon;
  }, [defaultSrc]);
  const { messages, formatMessage } = useIntl();
  return (
    <Box width={342} flexDirection="column" display="flex" alignItems="center">
      <ImageSlider
        index={imageIndex.value}
        afterChange={(index) => (imageIndex.value = index)}
        images={
          !defaultImg && tempImageList.value.length
            ? [...tempImageList.value.map((item) => item.images ?? item.url)]
            : [
                defaultImg,
                ...tempImageList.value.map((item) => item.images ?? item.url)
              ]
        }
      />
      <Button
        variant="outlined"
        component="label"
        sx={{
          mb: 2,
          mt: "16px",
          width: "292px",
          height: "46px",
          border: "1.5px solid var(--bg-color4)",
          "&:hover": {
            border: "1.5px solid var(--bg-color4)"
          },
          color: "var(--bg-color4)",
          borderRadius: "160px"
        }}
        disabled={tempImageList.value.length >= 10}
        startIcon={<img src={uploadIcon} alt="upload icon" />}
      >
        <IntlMessages id="superAdmin.user.add.imageUpload" />
        <input
          type="file"
          accept="image/*"
          hidden
          key={`${openCrop.value}`}
          onChange={handleImageChange}
        />
      </Button>
      <Button
        sx={{
          mb: 2,
          mt: "16px",
          width: "292px",
          height: "46px",
          borderRadius: "160px",
          backgroundColor: "#FDEDED",
          color: "#E84646",
          "&:hover": {
            backgroundColor: "#FDEDED",
            opacity: 0.8,
            color: "#E84646"
          }
        }}
        disabled={imageIndex.value === 0}
        onClick={() => {
          const newList = cloneDeep(tempImageList.value);
          newList.splice(imageIndex.value - 1, 1);
          tempImageList.value = cloneDeep(newList);
        }}
      >
        <IntlMessages id="common.deleteImg" />
      </Button>
      <Box
        p="16px"
        component={"span"}
        mt="24px"
        fontSize="14px"
        width="100%"
        textAlign="center"
      >
        <b>{messages["superAdmin.user.add.note"] as string}</b>
        {messages["superAdmin.user.add.imageNote"] as string}
      </Box>
      {openCrop.value && (
        <ImageCrop isOpen={openCrop} imgSrc={imageCrop.value} onCrop={onCrop} />
      )}
    </Box>
  );
};

export default ImageUploadProduct;
