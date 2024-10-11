import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import defaultIcon from "/assets/images/Profile.svg";
import uploadIcon from "/assets/images/UploadSimple.svg";

const ImageUpload = () => {
  const [selectedImage, setSelectedImage] = useState(defaultIcon);

  // Handle file upload
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
    }
  };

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
        <IntlMessages id="seniorAdmin.user.add.imageUpload" />
        <input
          type="file"
          accept="image/*"
          hidden
          onChange={handleImageChange}
        />
      </Button>
      <Typography component="p" mt="24px" fontSize="14px" width="100%">
        <b>
          <IntlMessages id="seniorAdmin.user.add.note" />
        </b>
        <IntlMessages id="seniorAdmin.user.add.imageNote" />
      </Typography>
    </Box>
  );
};

export default ImageUpload;
