import { Fonts } from "@crema/constants/AppEnums";
import { Box, BoxProps } from "@mui/material";
import { ReactNode } from "react";

const BankBadge = ({
    backgroundColor,
    value,
    ...props
}: { backgroundColor: string; value?: ReactNode } & BoxProps) => {
    return (
        <Box
            sx={{
                whiteSpace: "nowrap",
                color: "white",
                backgroundColor: backgroundColor,
                padding: "8px 12px",
                borderRadius: "30px",
                cursor: "context-menu",
                fontSize: 14,
                fontWeight: Fonts.MEDIUM,
                display: "inline-block",
                ...props,
            }}
        >
            {value}
        </Box>
    );
};

export default BankBadge;
