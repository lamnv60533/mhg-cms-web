import { Formik } from "formik";
import { formRef } from "@csm/components/Container";
import { Box } from "@mui/material";
import React from "react";
import MoreInfoFormDetail from "@csm/containers/admin/moreInfoTab/MoreInfoFormDetail.tsx";
import { MoreInfo } from "@csm/constants/AppInterfaces.ts";

export const MoreInfoTab = () => {
  return (
    <Box
      sx={{
        position: "relative",
      }}
    >
      <Formik
        innerRef={formRef}
        validateOnChange={false}
        validateOnBlur={false}
        initialValues={{
          email: "",
          gender: "",
          birthday: null,
          website: "",
          note: "",
        }}
        onSubmit={(data: MoreInfo, { setSubmitting }) => {
          setSubmitting(true);
          console.log("data: ", data);
          setSubmitting(false);
        }}
      >
        {() => (
          <>
            <MoreInfoFormDetail />
          </>
        )}
      </Formik>
    </Box>
  );
};
