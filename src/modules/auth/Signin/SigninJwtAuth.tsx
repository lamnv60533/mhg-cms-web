import React, { useState } from "react";
import AppInfoView from "@crema/components/AppInfoView";
import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import { useJWTAuthActions } from "@crema/services/auth/jwt-auth/JWTAuthProvider";
import ButtonRound from "@csm/components/Button/ButtonRound";
import UIInput from "@csm/form-components/UIInput";
import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import AuthWrapper from "../AuthWrapper";
import ArrowRight from "/src/assets/login/Vector.svg";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const SigninJwtAuth = () => {
  const navigate = useNavigate();
  const { signInUser } = useJWTAuthActions();
  const { messages } = useIntl();

  const methods = useForm({
    defaultValues: {
      email: "crema.demo@gmail.com",
      password: "Pass@1!@all",
    },
  });

  const [showPassword, setShowPassword] = useState(false);

  const onGoToForgetPassword = () => {
    navigate("/forget-password");
  };

  const onSubmit = (data: any) => {
    signInUser({
      email: data.email,
      password: data.password,
    });
  };

  return (
    <AuthWrapper>
      <Box sx={{ mt: "48px" }}>
        <Typography
          sx={{
            fontWeight: Fonts.REGULAR,
            color: "rgba(0, 0, 0, 0.5)",
          }}
        >
          <IntlMessages id="login.welcome" />
        </Typography>
        <Typography sx={{ fontWeight: Fonts.SEMI_BOLD, fontSize: "50px" }}>
          <IntlMessages id="login.title" />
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
                    value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                    message: String(messages["validation.emailFormat"]),
                  },
                }}
                render={({ field, fieldState }) => (
                  <Box sx={{ mb: "20px" }}>
                    <UIInput
                      label={`${messages["login.username.title"] as string}`}
                      placeholder={`${messages["login.username.placeholder"]}`}
                      fieldState={fieldState}
                      field={field}
                      disabled={false}
                    />
                  </Box>
                )}
              />
              <Controller
                name="password"
                control={methods.control}
                defaultValue=""
                rules={{
                  required: String(messages["validation.passwordRequired"]),
                }}
                render={({ field, fieldState }) => (
                  <Box position={"relative"} sx={{ mb: "40px" }}>
                    <Typography
                      position={"absolute"}
                      sx={{
                        right: 0,
                        opacity: 0.5,
                        fontWeight: Fonts.LIGHT,
                        fontSize: "14px",
                        cursor: "pointer",
                        zIndex: 1,
                        "&:hover": {
                          textDecoration: "underline",
                        },
                      }}
                      onClick={onGoToForgetPassword}
                    >
                      <IntlMessages id="common.forgetPassword" />
                    </Typography>
                    <UIInput
                      label={`${messages["login.password.title"] as string}`}
                      placeholder={`${messages["login.password.placeholder"]}`}
                      fieldState={fieldState}
                      field={field}
                      disabled={false}
                      isPassword={true}
                    />
                  </Box>
                )}
              />
              <ButtonRound
                onClick={methods.handleSubmit(onSubmit)}
                customVariant="primary"
                type="submit"
                sx={{
                  variant: "contained",
                  backgroundColor: "rgba(244, 116, 88, 1)",
                  color: "rgba(255, 255, 255, 1)",
                  p: "14px 26px",
                  mt: "40px",
                  borderRadius: "23px",
                  display: "flex",
                  margin: "auto",
                  "&:hover": {
                    backgroundColor: "#f48d76",
                    "& img": {
                      transform: "translateY(-1.5px)",
                    },
                  },
                }}
              >
                <Typography sx={{ marginRight: "13px" }}>
                  <IntlMessages id="login.button" />
                </Typography>
                <img src={ArrowRight} alt="" style={{ transition: "transform 0.2s ease" }} />
              </ButtonRound>
            </Box>
          </FormProvider>
        </Box>
      </Box>
      <AppInfoView />
    </AuthWrapper>
  );
};

export default SigninJwtAuth;
