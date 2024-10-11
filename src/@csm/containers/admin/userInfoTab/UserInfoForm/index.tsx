import { Box } from "@mui/material";
import UserInfoFormDetail from "./UserInfoFormDetail.tsx";
import { Formik } from "formik";
import React from "react";
import { formRef } from "@csm/components/Container";
import * as yup from "yup";

const validationSchema = yup.object({
  lastName: yup.string().required(""),
  firstName: yup.string().required(""),
  userName: yup.string().required(""),
  phone: yup.string().required(""),
  password: yup.string().required(""),
  passwordConfirm: yup.string().required(""),
  status: yup.string().required(""),
  forceChangePassword: yup.boolean().required(""),
});

const UserInfoForm = () => {
  return (
    <Box
      sx={{
        position: "relative",
      }}
    >
      <Formik
        innerRef={formRef}
        validateOnChange={false}
        validateOnBlur={true}
        initialValues={{
          lastName: "",
          firstName: "",
          userName: "",
          phone: "",
          password: "",
          passwordConfirm: "",
          status: "",
          forceChangePassword: true,
        }}
        validationSchema={validationSchema}
        onSubmit={(data, { setSubmitting }) => {
          setSubmitting(true);
          console.log("data: ", data);
          setSubmitting(false);
        }}
      >
        {() => (
          <>
            <UserInfoFormDetail />
          </>
        )}
      </Formik>
    </Box>
  );
};

export default UserInfoForm;
