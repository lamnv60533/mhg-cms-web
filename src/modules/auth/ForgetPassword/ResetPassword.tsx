import AppTextField from "@crema/components/AppFormComponents/AppTextField";
import AppInfoView from "@crema/components/AppInfoView";
import { Fonts } from "@crema/constants/AppEnums";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import IntlMessages from "@crema/helpers/IntlMessages";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Form, Formik } from "formik";
import { useEffect, useState } from "react";
import ReactCodeInput from "react-code-input";
import { useIntl } from "react-intl";
import * as yup from "yup";
import AuthWrapper from "../AuthWrapper";
import { useLocation, useNavigate } from "react-router-dom";
import { useJWTAuthActions } from "@crema/services/auth/jwt-auth/JWTAuthProvider";

const ResetPassword = () => {

  const location = useLocation();

  const { email, oldPassword } = location.state || {};

  const infoViewActionsContext = useInfoViewActionsContext();

  const [pin, setPin] = useState("");

  const { messages } = useIntl();

  const { resetPassword } = useJWTAuthActions();

  const navigate = useNavigate();

  const validationSchema = yup.object({
    newPassword: yup
      .string()
      .required(String(messages["validation.enterNewPassword"])),
    confirmPassword: yup
      .string()
      .required(String(messages["validation.reTypePassword"])),
  });

  useEffect(() => {
    if (!email || !oldPassword) {
      navigate("/signin");
    }
  }, [email, oldPassword, navigate]);

  if (!email || !oldPassword) {
    return null;
  }

  return (
    <AuthWrapper>
      <Box sx={{ width: "100%" }}>
        <Typography
          variant="h2"
          component="h2"
          sx={{
            mb: 1.5,
            color: (theme) => theme.palette.text.primary,
            fontWeight: Fonts.SEMI_BOLD,
            fontSize: { xs: 14, xl: 16 },
          }}
        >
          <IntlMessages id="common.resetPassword" />
        </Typography>

        <Formik
          validateOnChange={true}
          initialValues={{
            newPassword: "",
            confirmPassword: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(data, { setErrors, resetForm, setSubmitting }) => {
            if (pin.length !== 6) {
              infoViewActionsContext.fetchError({
                message: messages["validation.pinLength"] as string,
              });
            } else if (data.newPassword !== data.confirmPassword) {
              setErrors({
                confirmPassword: String(
                  <IntlMessages id="validation.passwordMisMatch" />
                ),
              });
            } else {
              setSubmitting(true);
              resetPassword({
                email: email,
                oldPassword: oldPassword,
                newPassword: data.newPassword,
              });
              resetForm();
              setSubmitting(false);
              navigate("/login")
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form noValidate autoComplete="off">
              <Box
                sx={{
                  mb: 6,
                  fontSize: { xs: 16, sm: 18 },
                }}
              >
                <Typography>
                  <IntlMessages id="common.verificationMessage" />
                </Typography>
              </Box>
              <Box
                sx={{
                  mb: { xs: 4, lg: 6 },
                }}
              >
                <ReactCodeInput
                  name="password"
                  type="password"
                  inputMode="numeric"
                  value={pin}
                  fields={6}
                  onChange={(value) => setPin(value)}
                />
              </Box>

              <Box
                sx={{
                  mb: { xs: 4, lg: 6 },
                }}
              >
                <AppTextField
                  name="newPassword"
                  label={<IntlMessages id="common.newPassword" />}
                  sx={{
                    width: "100%",
                  }}
                  variant="outlined"
                  type="password"
                />
              </Box>

              <Box
                sx={{
                  mb: { xs: 4, lg: 6 },
                }}
              >
                <AppTextField
                  name="confirmPassword"
                  label={<IntlMessages id="common.retypePassword" />}
                  sx={{
                    width: "100%",
                  }}
                  variant="outlined"
                  type="password"
                />
              </Box>

              <Button
                variant="contained"
                disabled={isSubmitting}
                color="primary"
                type="submit"
                sx={{
                  fontWeight: Fonts.REGULAR,
                  textTransform: "capitalize",
                  fontSize: 16,
                  minWidth: 160,
                }}
              >
                <IntlMessages id="common.resetMyPassword" />
              </Button>
            </Form>
          )}
        </Formik>
        <AppInfoView />
      </Box>
    </AuthWrapper>
  );
};

export default ResetPassword;
