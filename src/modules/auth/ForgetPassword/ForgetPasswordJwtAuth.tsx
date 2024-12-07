import AppInfoView from "@crema/components/AppInfoView";
import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import ButtonRound from "@csm/components/Button/ButtonRound";
import UIInput from "@csm/form-components/UIInput";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import AuthWrapper from "../AuthWrapper";
import ArrowRight from "/src/assets/login/Vector.svg";
import { useJWTAuthActions } from "@crema/services/auth/jwt-auth/JWTAuthProvider";

const ForgetPasswordJwtAuth = () => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const { getEmailOTP } = useJWTAuthActions();

  const onSubmit = (data: any) => {
    getEmailOTP(data.email)
  };

  const methods = useForm();

  const onGoToSignin = () => {
    navigate(`/signin`);
  };

  return (
    <AuthWrapper>
      <Box sx={{ mt: "80px" }}>
        <Typography sx={{ fontWeight: Fonts.SEMI_BOLD, fontSize: "50px" }}>
          {messages["forgetPassword.title"] as string}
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
                    value: /^[\w-\\.]+@([\w-]+\.)+[\w-]{2,4}$/,
                    message: String(messages["validation.emailFormat"])
                  }
                }}
                render={({ field, fieldState }) => (
                  <Box sx={{ mb: "40px" }}>
                    <UIInput
                      label={`${messages["common.emailAddress"] as string}`}
                      placeholder={`${messages["login.username.placeholder"]}`}
                      fieldState={fieldState}
                      field={{ ...field, autoFocus: true }}
                      disabled={false}
                    />
                  </Box>
                )}
              />
              <ButtonRound
                customVariant="primary"
                type="submit"
                sx={{
                  variant: "contained",
                  backgroundColor: "rgba(244, 116, 88, 1)",
                  color: "rgba(255, 255, 255, 1)",
                  p: "14px 26px",
                  borderRadius: "23px",
                  display: "flex",
                  margin: "auto",
                  "&:hover": {
                    backgroundColor: "#f48d76"
                  }
                }}
              >
                <Typography
                  sx={{
                    marginRight: "13px",
                    textTransform: "uppercase"
                  }}
                >
                  {messages["forgetPassword.button"] as string}
                </Typography>
                <img
                  src={ArrowRight}
                  alt=""
                  style={{ transition: "transform 0.2s ease" }}
                />
              </ButtonRound>
            </Box>
          </FormProvider>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              marginTop: "80px"
            }}
          >
            <Typography display="inline" sx={{ marginRight: "3px" }}>
              {messages["forgetPassword.havePasswordQuestion"] as string}
            </Typography>
            <Typography
              display="inline"
              sx={{ color: "rgba(244, 116, 88, 1)", cursor: "pointer" }}
              onClick={onGoToSignin}
            >
              {messages["common.signIn"] as string}
            </Typography>
          </Box>
        </Box>
      </Box>
      <AppInfoView />
    </AuthWrapper>
  );
};

export default ForgetPasswordJwtAuth;
