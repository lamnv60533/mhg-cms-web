import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloseIcon from "@mui/icons-material/Close";
import ErrorRoundedIcon from "@mui/icons-material/ErrorRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import WarningRoundedIcon from "@mui/icons-material/WarningRounded";
import { Alert, AlertTitle, Slide, Typography } from "@mui/material";
import { amber, green } from "@mui/material/colors";
import IconButton from "@mui/material/IconButton";
import Snackbar from "@mui/material/Snackbar";
import { styled } from "@mui/material/styles";
import clsx from "clsx";
import React, { useEffect } from "react";

const PREFIX = "AppMessageView";

const classes = {
  success: `${PREFIX}-success`,
  error: `${PREFIX}-error`,
  info: `${PREFIX}-info`,
  warning: `${PREFIX}-warning`,
  icon: `${PREFIX}-icon`,
  iconVariant: `${PREFIX}-iconVariant`,
  message: `${PREFIX}-message`,
  iconSuccess: `${PREFIX}-iconSuccess`,
  iconWarning: `${PREFIX}-iconWarning`,
  iconError: `${PREFIX}-iconError`,
  iconInfo: `${PREFIX}-iconInfo`
};

const StyledSnackbar = styled(Snackbar)(({ theme }) => ({
  [`& .${classes.success}`]: {
    borderColor: green[100]
  },

  [`& .${classes.error}`]: {
    borderColor: "rgba(139, 42, 42, 0.12)"
  },

  [`& .${classes.info}`]: {
    borderColor: "rgba(8, 57, 130, 0.12)"
  },

  [`& .${classes.warning}`]: {
    borderColor: amber[200]
  },

  [`& .${classes.iconSuccess}`]: {
    fontSize: 20,
    color: green[600]
  },

  [`& .${classes.iconError}`]: {
    fontSize: 20,
    color: theme.palette.error.main
  },

  [`& .${classes.iconWarning}`]: {
    fontSize: 20,
    color: amber[700]
  },

  [`& .${classes.iconInfo}`]: {
    fontSize: 20,
    color: theme.palette.primary.light
  },

  [`& .${classes.icon}`]: {
    fontSize: 20,
    color: "rgba(98, 108, 112, 1)"
  },

  [`& .${classes.iconVariant}`]: {
    opacity: 0.9,
    marginRight: theme.spacing(1)
  },

  [`& .${classes.message}`]: {
    display: "flex",
    alignItems: "center"
  }
}));

const variantIcon = {
  success: CheckCircleRoundedIcon,
  warning: ErrorRoundedIcon,
  error: WarningRoundedIcon,
  info: InfoRoundedIcon
};

function TransitionLeft(props: any) {
  return <Slide {...props} direction="left" />;
}

type AppMessageViewProps = {
  className?: string;
  message: string;
  title?: string;
  clearInfoView: () => void;
  variant: "success" | "error" | "warning" | "info";

  [x: string]: any;
};

const AppMessageView: React.FC<AppMessageViewProps> = (props) => {
  const [open, setOpen] = React.useState(false);
  const { clearInfoView, className, message, variant, title, ...other } = props;
  const Icon = variantIcon[variant];
  const timeoutRef = React.useRef<NodeJS.Timeout>();

  const onClose = () => {
    setOpen(false);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      console.log("clearInfoView");
    }, 2000);
  };
  useEffect(() => {
    if (message) {
      setOpen(true);
    }
    return () => {
      clearTimeout(timeoutRef.current);
    };
  }, [message]);

  return (
    <StyledSnackbar
      open={open}
      onClose={onClose}
      autoHideDuration={3500}
      TransitionComponent={TransitionLeft}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right"
      }}
    >
      <Alert
        className={clsx(classes[variant], className)}
        icon={
          <Icon
            className={clsx(
              classes.iconVariant,
              variant === "success" && classes.iconSuccess,
              variant === "warning" && classes.iconWarning,
              variant === "info" && classes.iconInfo,
              variant === "error" && classes.iconError
            )}
          />
        }
        variant="outlined"
        sx={{
          width: "420px",
          backgroundColor: "white",
          color: "black",
          fontSize: "14px",
          borderRadius: "8px"
        }}
        action={[
          <IconButton
            key="close"
            aria-label="close"
            color="inherit"
            onClick={onClose}
            size="large"
          >
            <CloseIcon
              className={classes.icon}
              sx={{ fontSize: "18px", color: "rgba(98, 108, 112, 1)" }}
            />
          </IconButton>
        ]}
      >
        {title && (
          <AlertTitle sx={{ color: "rgba(25, 27, 28, 1)" }}>{title}</AlertTitle>
        )}
        <Typography sx={{ color: "rgba(98, 108, 112, 1)" }}>
          {message}
        </Typography>
      </Alert>
    </StyledSnackbar>
  );
};

export default AppMessageView;
