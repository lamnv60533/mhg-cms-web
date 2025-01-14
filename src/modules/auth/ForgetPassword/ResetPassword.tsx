import AppInfoView from "@crema/components/AppInfoView";
import { Fonts } from "@crema/constants/AppEnums";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useIntl } from "react-intl";
import AuthWrapper from "../AuthWrapper";
import { useLocation } from "react-router-dom";
import { useJWTAuthActions } from "@crema/services/auth/jwt-auth/JWTAuthProvider";
import { Controller, FormProvider, useForm } from "react-hook-form";
import ButtonRound from "@csm/components/Button/ButtonRound";
import UIInput from "@csm/form-components/UIInput";

const ResetPassword = () => {
  const { messages } = useIntl();
  const { resetPassword } = useJWTAuthActions();
  const methods = useForm();
  const newPassword = methods.watch("newPassword");
  const location = useLocation();
  const { isFirstLoginResetPassword, username, token } = location.state || {};

  const onSubmit = (data: any) => {
    if (data.oldPassword) {
      resetPassword({
        username: username,
        newPassword: data.newPassword,
        oldPassword: data.oldPassword
      });
    } else {
      resetPassword({
        username: username,
        newPassword: data.newPassword,
        token: token
      });
    }
  };

  return (
    <AuthWrapper>
      <Box sx={{ mt: "48px" }}>
        <Typography sx={{ fontWeight: Fonts.SEMI_BOLD, fontSize: "50px" }}>
          Đổi mật khẩu
        </Typography>

        <Box sx={{ mb: { xs: 3, xl: 4 }, mt: "55px" }}>
          <FormProvider {...methods}>
            <Box
              component="form"
              onSubmit={methods.handleSubmit(onSubmit)}
              bgcolor={"#fff"}
            >
              {isFirstLoginResetPassword && (
                <Controller
                  name="oldPassword"
                  control={methods.control}
                  rules={{
                    required: String(messages["validation.passwordRequired"])
                  }}
                  render={({ field, fieldState }) => (
                    <Box sx={{ mb: "20px" }}>
                      <UIInput
                        label="Mật khẩu cũ"
                        placeholder=""
                        fieldState={fieldState}
                        field={{
                          ...field,
                          autoFocus: isFirstLoginResetPassword
                        }}
                        disabled={false}
                        isPassword={true}
                      />
                    </Box>
                  )}
                />
              )}
              <Controller
                name="newPassword"
                control={methods.control}
                rules={{
                  required: String(messages["validation.passwordRequired"])
                }}
                render={({ field, fieldState }) => (
                  <Box sx={{ mb: "20px" }}>
                    <UIInput
                      label="Mật khẩu mới"
                      placeholder=""
                      fieldState={fieldState}
                      field={{
                        ...field,
                        autoFocus: !isFirstLoginResetPassword
                      }}
                      disabled={false}
                      isPassword={true}
                    />
                  </Box>
                )}
              />
              <Controller
                name="confirmNewPassword"
                control={methods.control}
                defaultValue=""
                rules={{
                  required: String(messages["validation.passwordRequired"]),
                  validate: (value) =>
                    value === newPassword || "Mật khẩu không khớp"
                }}
                render={({ field, fieldState }) => (
                  <Box sx={{ mb: "20px" }}>
                    <UIInput
                      label="Xác nhận mật khẩu"
                      placeholder=""
                      fieldState={fieldState}
                      field={{ ...field }}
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
                    backgroundColor: "#f48d76"
                  }
                }}
              >
                <Typography>Xác nhận</Typography>
              </ButtonRound>
            </Box>
          </FormProvider>
        </Box>
        <AppInfoView />
      </Box>
    </AuthWrapper>
  );
};

export default ResetPassword;
