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
    const { verifyOTP } = useJWTAuthActions();

    const methods = useForm({
        defaultValues: {
            email: email,
            otp: ""
        },
    });

    const onSubmit = (data) => {
        methods.reset();
        verifyOTP(data)
    };

    return (
        <AuthWrapper>
            <Box sx={{ mt: "80px" }}>
                <Typography sx={{ fontWeight: Fonts.SEMI_BOLD, fontSize: "50px" }}>
                    <IntlMessages id="forgetPassword.title" />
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
                        justifyContent: "center",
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
            <AppInfoView />
        </AuthWrapper>
    );
};

export default VerifyEmailPin;
