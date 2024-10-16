import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import { useAuthMethod } from "@crema/hooks/AuthHooks";
import ButtonRound from "@csm/components/Button/ButtonRound";
import UIInput from "@csm/form-components/UIInput";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Typography } from "@mui/material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import AuthWrapper from "../AuthWrapper";
import ArrowRight from "/src/assets/login/Vector.svg";
import AppInfoView from "@crema/components/AppInfoView";
import AppMessageView from "@crema/components/AppMessageView";

const SigninFirebase = () => {
  const navigate = useNavigate();
  const { logInWithEmailAndPassword } = useAuthMethod();

  const Schema = yup.object({
    email: yup
      .string()
      .email("Email không hợp lệ")
      .required("Vui lòng nhập trường này"),
    password: yup
      .string()
      .required("Vui lòng nhập trường này")
      .min(6, "Mật khẩu phải chứa từ 6 kí tự trở lên"),
  });

  const methods = useForm({
    defaultValues: {
      email: "crema.demo@gmail.com",
      password: "Pass@1!@all",
    },
    resolver: yupResolver(Schema),
  });

  const {
    formState: { errors },
    setValue,
  } = methods

  const onGoToForgetPassword = () => {
    navigate("/forget-password");
  };

  const onSubmit = (data: any) => {
    logInWithEmailAndPassword(data);
  };

  return (
    <AuthWrapper>
      <Box sx={{ mt: "48px" }}>
        <Typography
          sx={{
            fontWeight: Fonts.REGULAR,
            fontSize: "16px",
            color: "rgba(0, 0, 0, 0.5)",
          }}
        >
          Chào mừng bạn quay lại !!!
        </Typography>
        <Typography sx={{ fontWeight: Fonts.SEMI_BOLD, fontSize: "50px" }}>
          Đăng nhập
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
                render={({ field, fieldState }) => (
                  <Box sx={{ mb: "20px" }}>
                    <UIInput
                      label="Tên đăng nhập"
                      placeholder="Enter you email"
                      fieldState={fieldState}
                      field={field}
                    />

                  </Box>
                )}
              />
              <Controller
                name="password"
                control={methods.control}
                defaultValue=""
                render={({ field, fieldState }) => (
                  <Box position={"relative"} sx={{ mb: "40px" }}>
                    <Typography
                      position={"absolute"}
                      sx={{
                        right: 0,
                        opacity: 0.5,
                        fontWeight: Fonts.LIGHT,
                        fontSize: "16px",
                        cursor: "pointer",
                        zIndex: 1,
                      }}
                      onClick={onGoToForgetPassword}
                    >
                      <IntlMessages id="common.forgetPassword" />
                    </Typography>
                    <UIInput
                      label="Mật khẩu"
                      placeholder="Enter your password"
                      fieldState={fieldState}
                      field={field}
                      type="password"
                    />
                  </Box>
                )}
              />

              <ButtonRound
                onClick={methods.handleSubmit(onSubmit)}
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
                <Typography sx={{ marginRight: "13px" }}>
                  Đăng nhập
                </Typography>
                <img src={ArrowRight} alt="" />
              </ButtonRound>
            </Box>
          </FormProvider>
        </Box>
        <AppInfoView />
      </Box>
    </AuthWrapper>
  );
};

export default SigninFirebase;