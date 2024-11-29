import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import IntlMessages from "@crema/helpers/IntlMessages";
import ImageCrop from "@csm/components/ImageCrop";
import { Box, Button } from "@mui/material";
import { Image } from "@phosphor-icons/react";
import { useSignal } from "@preact/signals-react";
import { CgClose } from "react-icons/cg";
import { useIntl } from "react-intl";
import { maxSizeImage } from "../../../utils/constant";
import { DeleteAnswer, SurveyItem } from "./Survey.styles";
import uploadIcon from "/assets/images/UploadSimple.svg";

type Props = {
  valueAnswer?: string | Blob;
  isCrop?: boolean;
  aspectRatio?: number;
  onAnswer?: (file?: File) => void;
  onDelete?: () => void;
};

const SurveySingleImage = ({
  valueAnswer,
  onAnswer,
  onDelete,
  isCrop,
  aspectRatio
}: Props) => {
  const openCrop = useSignal<boolean>(false);
  const imageCrop = useSignal<string>();
  const selectedImage = useSignal<string>(
    valueAnswer instanceof Blob ? URL.createObjectURL(valueAnswer) : valueAnswer
  );
  const { fetchError } = useInfoViewActionsContext();
  const { formatMessage } = useIntl();

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      if (isCrop) {
        openCrop.value = true;
        imageCrop.value = URL.createObjectURL(file);
        return;
      }

      selectedImage.value = URL.createObjectURL(file);

      onAnswer?.(file);
    }
  };

  const onCrop = (blobRaw: Blob | string) => {
    selectedImage.value =
      typeof blobRaw === "string" ? blobRaw : URL.createObjectURL(blobRaw);
    const blob =
      blobRaw === "string"
        ? new Blob([blobRaw], { type: "image/png" })
        : (blobRaw as Blob);
    const file = new File([blob], new Date().getTime().toString(), {
      type: blob.type
    });
    selectedImage.value =
      typeof file === "string" ? file : URL.createObjectURL(file);

    if (file.size <= maxSizeImage) {
      onAnswer?.(file);
    } else {
      fetchError({
        message: formatMessage(
          { id: "error.imageSize" },
          { value: `${maxSizeImage / 1024}KB` }
        )
      });
    }

    onAnswer?.(file);
  };
  return (
    <SurveyItem>
      {selectedImage.value ? (
        <Box width={30} height={30}>
          <img
            src={selectedImage.value}
            alt="Uploaded Preview"
            width="100%"
            height="100%"
            style={{ maxHeight: "160px" }}
          />
        </Box>
      ) : (
        <Image size={28} />
      )}
      <Button
        component="label"
        sx={{
          width: "100%",
          backgroundColor: "#fff",
          fontSize: "16px",
          borderBottom: "1px solid #9F9A9A",
          borderRadius: "0"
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
      <DeleteAnswer onClick={onDelete}>
        <CgClose color="#9F9A9A" fontSize={"20px"} />
      </DeleteAnswer>
      {openCrop.value && (
        <ImageCrop
          isOpen={openCrop}
          imgSrc={imageCrop.value}
          onCrop={onCrop}
          aspectRatio={aspectRatio}
        />
      )}
    </SurveyItem>
  );
};

export default SurveySingleImage;
