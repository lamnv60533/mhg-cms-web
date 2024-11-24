import AppInfoView from "@crema/components/AppInfoView";
import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import { Box, Typography } from "@mui/material";
import AuthWrapper from "../AuthWrapper";
import ReactCodeInput from "react-code-input";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { useJWTAuthActions } from "@crema/services/auth/jwt-auth/JWTAuthProvider";

const VerifyEmailPin = () => {
    const location = useLocation()
    const { email } = location.state || {};
    const { verifyOTP, getEmailOTP } = useJWTAuthActions();

    const methods = useForm({
        defaultValues: {
            otp: ""
        },
    });

    const sendOTP = () => {
        getEmailOTP(email)
    }

    const onSubmit = (data) => {
        verifyOTP({
            email: email,
            otp : data.otp
        })
        methods.reset();
    };

    return (
        <AuthWrapper>
            <Box sx={{ mt: "60px" }}>
                <Typography sx={{ fontWeight: Fonts.SEMI_BOLD, fontSize: "40px" }}>
                    XÁC MINH EMAIL
                </Typography>
            </Box>
            <Box
                sx={{
                    mt: 5,
                }}
            >
                <Typography sx={{ fontWeight: Fonts.LIGHT, fontSize: "14px" }}>
                    Vui lòng nhập 6 chữ số chúng tôi đã gửi tới
                </Typography>
                <Typography sx={{ fontWeight: Fonts.SEMI_BOLD, fontSize: "14px" }}>
                    {email.replace(/(?<=^.{2}).*(?=@)/, (match) => "*".repeat(match.length))}
                </Typography>
            </Box>
            <FormProvider {...methods}>
                <Box
                    component="form"
                    onSubmit={methods.handleSubmit(onSubmit)}
                    bgcolor={"#fff"}
                    sx={{
                        width: "100%",
                        display: "flex",
                        mt: 5,
                    }}
                >
                    <Controller
                        name="otp"
                        control={methods.control}
                        render={({ field }) => (
                            <ReactCodeInput
                                {...field}
                                type="password"
                                inputMode="numeric"
                                fields={6}
                                value={methods.getValues("otp")}
                                onChange={(value) => {
                                    methods.setValue("otp", value);
                                    if (value.length === 6) {
                                        methods.handleSubmit(onSubmit)();
                                    }
                                }}
                            />
                        )}
                    />
                </Box>
            </FormProvider>
            <Typography
                sx={{
                    opacity: 0.5,
                    mt: 5,
                    fontSize: "14px",
                    fontWeight: Fonts.SEMI_BOLD,
                    cursor: "pointer",
                    zIndex: 1,
                    "&:hover": {
                        textDecoration: "underline"
                    }
                }}
                onClick={sendOTP}
            >
                Gửi lại
            </Typography>
            <AppInfoView />
        </AuthWrapper>
    );
};

export default VerifyEmailPin;
