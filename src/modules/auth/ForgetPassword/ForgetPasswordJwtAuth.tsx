import AppInfoView from "@crema/components/AppInfoView";
import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import AuthWrapper from "../AuthWrapper";
import ButtonRound from "@csm/components/Button/ButtonRound";
import UIInput from "@csm/form-components/UIInput";
import ArrowRight from "/src/assets/login/Vector.svg";
import { FormProvider, Controller, useForm } from "react-hook-form";


const ForgetPasswordJwtAuth = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();

  const onSubmit = (data: any) => {

  };
  const methods = useForm({

  });

  const onGoToSignin = () => {
    navigate(`/signin`);
  };

  return (
    // <AuthWrapper>
    //   <Box sx={{ width: "100%" }}>
    //     <Box sx={{ mb: { xs: 8, xl: 10 } }}>
    //       <Typography
    //         variant="h2"
    //         component="h2"
    //         sx={{
    //           mb: 1.5,
    //           color: (theme) => theme.palette.text.primary,
    //           fontWeight: Fonts.SEMI_BOLD,
    //           fontSize: { xs: 14, xl: 16 },
    //         }}
    //       >
    //         <IntlMessages id="common.forgetPassword" />
    //       </Typography>

    //       <Typography
    //         sx={{
    //           pt: 3,
    //           fontSize: 15,
    //           color: "grey.700",
    //         }}
    //       >
    //         <span style={{ marginRight: 4 }}>
    //           <IntlMessages id="common.alreadyHavePassword" />
    //         </span>
    //         <Box
    //           component="span"
    //           sx={{
    //             fontWeight: Fonts.MEDIUM,
    //             "& a": {
    //               color: (theme) => theme.palette.primary.main,
    //               textDecoration: "none",
    //             },
    //           }}
    //         >
    //           <Link to="/signin">
    //             <IntlMessages id="common.signIn" />
    //           </Link>
    //         </Box>
    //       </Typography>
    //     </Box>

    //     <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
    //       <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
    //         <Formik
    //           validateOnChange={true}
    //           initialValues={{
    //             email: "",
    //           }}
    //           validationSchema={validationSchema}
    //           onSubmit={(data, { setSubmitting, resetForm }) => {
    //             setSubmitting(true);
    //             //reset password api goes here
    //             setSubmitting(false);
    //             resetForm();
    //           }}
    //         >
    //           {({ isSubmitting }) => (
    //             <Form style={{ textAlign: "left" }}>
    //               <Box sx={{ mb: { xs: 5, lg: 8 } }}>
    //                 <AppTextField
    //                   placeholder="Email"
    //                   name="email"
    //                   label={messages["common.emailAddress"] as string}
    //                   sx={{
    //                     width: "100%",
    //                     "& .MuiInputBase-input": {
    //                       fontSize: 14,
    //                     },
    //                   }}
    //                   variant="outlined"
    //                 />
    //               </Box>

    //               <div>
    //                 <Button
    //                   variant="contained"
    //                   color="primary"
    //                   disabled={isSubmitting}
    //                   sx={{
    //                     fontWeight: Fonts.REGULAR,
    //                     textTransform: "capitalize",
    //                     fontSize: 16,
    //                     minWidth: 160,
    //                   }}
    //                   type="submit"
    //                 >
    //                   <IntlMessages id="common.sendNewPassword" />
    //                 </Button>
    //               </div>
    //             </Form>
    //           )}
    //         </Formik>
    //       </Box>

    //       <AppInfoView />
    //     </Box>
    //   </Box>
    // </AuthWrapper>
    <AuthWrapper>
      <Box sx={{ mt: "80px" }}>
        <Typography sx={{ fontWeight: Fonts.SEMI_BOLD, fontSize: "50px" }}>
          <IntlMessages id="forgetPassword.title" />
        </Typography>

        <Box sx={{ mb: { xs: 3, xl: 4 }, mt: "55px" }}>
          <FormProvider {...methods}>
            <Box
              component="form"
              onSubmit={methods.handleSubmit(onSubmit)}
              bgcolor={"#fff"}
            >
              <Controller
                name="email"
                control={methods.control}
                rules={{
                  required: String(messages["validation.emailRequired"]),
                  pattern: {
                    value: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
                    message: String(messages["validation.emailFormat"]),
                  },
                }}
                render={({ field, fieldState }) => (
                  <Box sx={{ mb: "20px" }}>
                    <UIInput
                      label={`${messages["common.emailAddress"] as string}`}
                      placeholder={`${messages["login.username.placeholder"]}`}
                      fieldState={fieldState}
                      field={field}
                    />
                  </Box>
                )}
              />

              <ButtonRound
                customVariant="primary"
                sx={{
                  variant: "contained",
                  backgroundColor: "rgba(244, 116, 88, 1)",
                  color: "rgba(255, 255, 255, 1)",
                  p: "14px 26px",
                  mt: "40px",
                  borderRadius: "23px",
                  display: "flex",
                  margin: "auto",
                }}
              >
                <Typography
                  sx={{ marginRight: "13px", textTransform: "uppercase" }}
                >
                  <IntlMessages id="forgetPassword.button" />
                </Typography>
                <img src={ArrowRight} alt="" />
              </ButtonRound>
            </Box>
          </FormProvider>
          <Box sx={{ display: "flex", justifyContent: "center", marginTop: "120px" }}>
            <Typography display="inline">Bạn đã có mật khẩu? </Typography>
            <Typography
              display="inline"
              sx={{ color: "orange", cursor: "pointer" }}
              onClick={onGoToSignin}
            >
              Đăng nhập
            </Typography>
          </Box>
        </Box>
      </Box>
      <AppInfoView />
    </AuthWrapper>
  );
};

export default ForgetPasswordJwtAuth;
