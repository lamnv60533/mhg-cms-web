import ImageUpload from "@csm/containers/admin/ImageUpload.tsx";
import { Box, Stack } from "@mui/material";
import UserInfoForm from "@csm/containers/admin/userInfoTab/UserInfoForm";
import React from "react";

export const UserInfo = () => {
  return (
    <Stack spacing="50px" direction="row" sx={{ p: "32px 20px" }}>
      <ImageUpload />
      <Box flex={1}>
        <UserInfoForm />
      </Box>
    </Stack>
  );
};
