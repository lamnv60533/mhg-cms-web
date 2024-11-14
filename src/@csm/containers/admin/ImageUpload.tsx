import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import ImageCrop from "@csm/components/ImageCrop";
import ImageSlider from "@csm/components/ImageSlider";
import { Box, Button } from "@mui/material";
import { SxProps } from "@mui/system";
import { useSignal } from "@preact/signals-react";
import { cloneDeep, isEmpty, isNull } from "lodash";
import { ReactNode, useEffect, useMemo } from "react";
import "react-image-crop/dist/ReactCrop.css";
import defaultIcon from "/assets/images/Profile.svg";
import uploadIcon from "/assets/images/UploadSimple.svg";

type Props = {
  note?: ReactNode;
  defaultSrc?: string;
  isSlide?: boolean;
  isCrop?: boolean;
  aspectRatio?: number;
  onChanged?: (file?: Blob | Blob[]) => void;
};
const ImageUpload = ({
  note,
  defaultSrc,
  onChanged,
  isSlide,
  isCrop,
  aspectRatio,
  ...rest
}: Props & SxProps) => {
  const selectedImage = useSignal<string>(defaultSrc ?? defaultIcon);
  const imageIndex = useSignal<number>(0);
  const openCrop = useSignal<boolean>(false);
  const images = useSignal<string[]>([]);
  const imageCrop = useSignal<string>();

  const isRemove = useMemo(() => {
    if (defaultSrc) {
      return selectedImage.value !== defaultSrc;
    }

    return selectedImage.value !== defaultIcon;
  }, [selectedImage.value]);

  // Handle file upload
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (isCrop) {
        openCrop.value = true;
        imageCrop.value = URL.createObjectURL(file);
        return;
      }
      if (isSlide) {
        images.value = [...images.value, URL.createObjectURL(file)];
        return;
      }
      selectedImage.value = URL.createObjectURL(file);

      onChanged?.(file);
    }
  };

  const handleRemove = () => {
    selectedImage.value = defaultSrc ?? defaultIcon;
    if (isSlide) {
      const newList = cloneDeep(images.value);
      newList.splice(imageIndex.value, 1);
      images.value = cloneDeep(newList);
    }
  };

  const onCrop = (file: Blob | string) => {
    if (isSlide) {
      images.value = [
        ...images.value,
        typeof file === "string" ? file : URL.createObjectURL(file)
      ];
      imageIndex.value = images.value.length - 1;
      onChanged?.(
        images.value.map((item) =>
          typeof item === "string"
            ? new Blob([item], { type: "image/png" })
            : item
        )
      );
    } else {
      selectedImage.value =
        typeof file === "string" ? file : URL.createObjectURL(file);

      onChanged?.(
        typeof file === "string"
          ? new Blob([file], { type: "image/png" })
          : file
      );
    }
  };

  useEffect(() => {
    selectedImage.value =
      !isNull(defaultSrc) && !isEmpty(defaultSrc) ? defaultSrc : defaultIcon;
  }, [defaultSrc]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 2,
        width: "292px",
        ...rest
      }}
    >
      <Box width={152} height={152}>
        {isSlide && images.value.length ? (
          <ImageSlider
            index={imageIndex.value}
            afterChange={(index) => (imageIndex.value = index)}
            images={images.value}
          />
        ) : (
          <img
            src={selectedImage.value}
            alt="Uploaded Preview"
            width="100%"
            height="100%"
            style={{ maxHeight: "160px" }}
          />
        )}
      </Box>

      <Button
        variant="outlined"
        component="label"
        sx={{
          mb: 2,
          mt: "16px",
          width: "292px",
          height: "40px",
          border: "1.5px solid var(--bg-color4)",
          color: "var(--bg-color4)"
        }}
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
      {((!isSlide && isRemove) || (isSlide && images.value.length > 0)) && (
        <Button
          sx={{
            mb: 2,
            mt: "16px",
            width: "292px",
            height: "40px",
            color: "var(--text-color6)",
            backgroundColor: "var(--bg-color8)",
            border: "1.5px solid var(--bg-color8)",
            ":hover": {
              backgroundColor: "var(--bg-color8)"
            }
          }}
          onClick={() => handleRemove()}
        >
          <IntlMessages id="imageUpload.remove" />
        </Button>
      )}
      {note ?? (
        <Box mt="24px" fontSize="14px" width="100%">
          <b>
            <IntlMessages id="superAdmin.user.add.note" />
          </b>
          <IntlMessages id="superAdmin.user.add.imageNote" />
        </Box>
      )}
      {openCrop.value && (
        <ImageCrop
          isOpen={openCrop}
          imgSrc={imageCrop.value}
          onCrop={onCrop}
          aspectRatio={aspectRatio}
        />
      )}
    </Box>
  );
};

export default ImageUpload;
