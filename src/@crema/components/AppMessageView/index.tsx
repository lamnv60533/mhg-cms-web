import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';
import WarningIcon from '@mui/icons-material/Warning';
import { Alert, AlertTitle, Slide, Typography } from '@mui/material';
import { amber, green } from '@mui/material/colors';
import IconButton from '@mui/material/IconButton';
import Snackbar from '@mui/material/Snackbar';
import SnackbarContent from '@mui/material/SnackbarContent';
import { styled } from '@mui/material/styles';
import clsx from 'clsx';
import React, { useEffect } from 'react';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ErrorRoundedIcon from '@mui/icons-material/ErrorRounded';
import WarningRoundedIcon from '@mui/icons-material/WarningRounded';
import { BorderColorOutlined } from '@mui/icons-material';


const PREFIX = 'AppMessageView';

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
  iconInfo: `${PREFIX}-iconInfo`,
};

const StyledSnackbar = styled(Snackbar)(({ theme }) => ({
  [`& .${classes.success}`]: {
    borderColor: green[600],
  },
  
  [`& .${classes.error}`]: {
    borderColor: theme.palette.error.main, 
  },

  [`& .${classes.info}`]: {
    borderColor: theme.palette.primary.light,
  },

  [`& .${classes.warning}`]: {
    borderColor: amber[700], 
  },

  [`& .${classes.iconSuccess}`]: {
    fontSize: 20,
    color: green[600],
  },

  [`& .${classes.iconError}`]: {
    fontSize: 20,
    color: theme.palette.error.main,
  },

  [`& .${classes.iconWarning}`]: {
    fontSize: 20,
    color: amber[700],
  },

  [`& .${classes.iconInfo}`]: {
    fontSize: 20,
    color: theme.palette.primary.light,
  },

  [`& .${classes.icon}`]: {
    fontSize: 20,
    color: "rgba(98, 108, 112, 1)",
  },

  [`& .${classes.iconVariant}`]: {
    opacity: 0.9,
    marginRight: theme.spacing(1),
  },

  [`& .${classes.message}`]: {
    display: 'flex',
    alignItems: 'center',
  },
}));

const variantIcon = {
  success: CheckCircleRoundedIcon,
  warning: ErrorRoundedIcon,
  error: WarningRoundedIcon,
  info: InfoRoundedIcon,
};

function TransitionLeft(props: any) {
  return <Slide {...props} direction='left' />;
}

type AppMessageViewProps = {
  className?: string;
  message: string;
  clearInfoView: () => void;
  variant: 'success' | 'error' | 'warning' | 'info';

  [x: string]: any;
};

const AppMessageView: React.FC<AppMessageViewProps> = (props) => {
  const [open, setOpen] = React.useState(false);
  const { clearInfoView, className, message, variant, ...other } = props;
  const Icon = variantIcon[variant];

  const onClose = () => {
    setOpen(false);
    setTimeout(() => clearInfoView(), 500);
  };
  useEffect(() => {
    if (message) {
      setOpen(true);
    }
  }, [message]);

  return (
    <StyledSnackbar
      open={open}
      onClose={onClose}
      //autoHideDuration={3500}
      TransitionComponent={TransitionLeft}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
    >
      <Alert
        className={clsx(classes[variant], className)}
        icon={<Icon className={clsx(
          classes.iconVariant, 
          variant === 'success' && classes.iconSuccess,
          variant === 'warning' && classes.iconWarning,
          variant === 'info' && classes.iconInfo,
          variant === 'error' && classes.iconError,)}/>}
        variant="outlined"
        sx={{
          width: '420px',
          height: "78px",
          backgroundColor: "white",
          color: "black",
          fontSize: "14px",
          borderRadius: "8px",
        }}
        action={[
          <IconButton
            key='close'
            aria-label='close'
            color='inherit'
            onClick={onClose}
            size='large'
          >
            <CloseIcon className={classes.icon} sx={{ fontSize: "18px", color: "rgba(98, 108, 112, 1)" }} />
           
          </IconButton>,
        ]}
      >
        <AlertTitle sx={{ color: "rgba(25, 27, 28, 1)" }}>This is a {variant} alerts.</AlertTitle>
        <Typography sx={{ color: "rgba(98, 108, 112, 1)" }}>
          {message}
        </Typography>
      </Alert>
    </StyledSnackbar>

    // <StyledSnackbar
    //   anchorOrigin={{
    //     vertical: 'bottom',
    //     horizontal: 'right',
    //   }}
    //   open={open}
    //   onClose={onClose}
    //   //autoHideDuration={3500}
    //   TransitionComponent={TransitionLeft}
    // >
    //   <SnackbarContent
    //     className={clsx(classes[variant], className)}
    //     aria-describedby='client-snackbar'
    //     message={
    //       <span id='client-snackbar' className={classes.message}>
    //         <Icon className={clsx(classes.icon, classes.iconVariant)} />
    //         {message}
    //         {clsx(classes[variant], className)}
    //       </span>
    //     }
    //     action={[
    //       <IconButton
    //         key='close'
    //         aria-label='close'
    //         color='inherit'
    //         onClick={onClose}
    //         size='large'
    //       >
    //         <CloseIcon className={classes.icon} />
    //       </IconButton>,
    //     ]}
    //     {...other}
    //     sx={{
    //       width: "420px",
    //       backgroundColor: "white",
    //       color: "black",
    //       //checkType(variant)
    //     }}
    //   >

    //   </SnackbarContent>
    // </StyledSnackbar >
  );
};

export default AppMessageView;
