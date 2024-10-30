import React, { useState, ReactNode, useMemo, useEffect } from "react";
import { Box, Button } from "@mui/material";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import defaultIcon from "/assets/images/Profile.svg";
import uploadIcon from "/assets/images/UploadSimple.svg";
import { isNull, isEmpty } from "lodash";

type Props = {
  note?: ReactNode;
  defaultSrc?: string;
  onChanged?: (file?: Blob) => void;
};
const ImageUpload = ({ note, defaultSrc, onChanged }: Props) => {
  const [selectedImage, setSelectedImage] = useState(defaultSrc ?? defaultIcon);

  const isRemove = useMemo(() => {
    if (defaultSrc) {
      return selectedImage !== defaultSrc;
    }

    return selectedImage !== defaultIcon;
  }, [selectedImage]);

  // Handle file upload
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
      onChanged?.(file);
    }
  };

  const handleRemove = () => {
    setSelectedImage(defaultSrc ?? defaultIcon);
    onChanged?.();
  };

  useEffect(() => {
    setSelectedImage(
      !isNull(defaultSrc) && !isEmpty(defaultSrc) ? defaultSrc : defaultIcon,
    );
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
      }}
    >
      <Box width={152} height={152}>
        <img
          src={selectedImage}
          alt="Uploaded Preview"
          width="100%"
          height="100%"
          style={{ maxHeight: "160px" }}
        />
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
          color: "var(--bg-color4)",
        }}
        startIcon={<img src={uploadIcon} alt="upload icon" />}
      >
        <IntlMessages id="superAdmin.user.add.imageUpload" />
        <input
          type="file"
          accept="image/*"
          hidden
          onChange={handleImageChange}
        />
      </Button>
      {isRemove && (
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
              backgroundColor: "var(--bg-color8)",
            },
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
    </Box>
  );
};

export default ImageUpload;
