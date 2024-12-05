import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  Slide,
  Typography
} from "@mui/material";
import Button from "@mui/material/Button";
import { TransitionProps } from "@mui/material/transitions";
import React, { Component, createRef, forwardRef } from "react";
import questionIcon from "/src/assets/icon/question.png";
const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },

  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});
interface PromiseInfo {
  resolve?: (value: unknown) => void;
}

interface Props {}
interface Params {
  title?: string;
  message?: string;
  iconSrc?: string;
  negative?: {
    hide?: boolean;
    text?: string;
    onClick?: () => Promise<void>;
  };
  positive?: {
    text?: string;
    onClick?: () => Promise<void>;
  };
}
interface State {
  show: boolean;
  params: Params;
  getTextSanitizeHtml: (htmlContent?: string | undefined) => string;
}

export const dialogRef = createRef<DialogComponent>();

class DialogComponent extends Component<
  Props & { ref: React.Ref<DialogComponent> },
  State
> {
  state: State = {
    show: false,
    params: {},
    getTextSanitizeHtml: () => ""
  };
  cancelRef = createRef<HTMLButtonElement>();
  isInitSanitizeHtml = false;
  promiseInfo: PromiseInfo = {};
  currentTask = new Promise((resolve) => {
    resolve("init");
  });
  show = (params: Params) => {
    if (this.state.show) {
      return this.currentTask;
    }

    return (this.currentTask = new Promise((resolve) => {
      this.promiseInfo = {
        resolve
      };

      this.setState({
        show: true,
        params
      });
    }));
  };
  unshow = () => {
    this.setState({
      show: false,
      params: {}
    });
    this.promiseInfo.resolve?.(false);
  };
  handleNegative = async () => {
    const { negative } = this.state.params;
    if (negative?.onClick) {
      await negative?.onClick();
    }

    this.setState({
      show: false,
      params: {}
    });
    this.promiseInfo.resolve?.(false);
  };
  handlePositive = async () => {
    const { positive } = this.state.params;
    if (positive?.onClick) {
      await positive?.onClick();
    }

    this.setState({
      show: false,
      params: {}
    });
    this.promiseInfo.resolve?.(true);
  };

  render = () => {
    return (
      <Dialog
        TransitionComponent={Transition}
        open={this.state.show}
        // onClose={this.handleNegative}
      >
        <DialogContent
          sx={{
            color: "text.secondary",
            fontSize: 14,
            width: 450,
            mx: "auto",
            borderRadius: "10px",
            py: "35px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}
          id="alert-dialog-description"
        >
          <Box
            component="img"
            mb="20px"
            width={120}
            height={120}
            src={questionIcon}
            alt=""
          />
          <Typography
            sx={{
              fontWeight: Fonts.SEMI_BOLD,
              fontSize: 30,
              textAlign: "center"
            }}
            id="alert-dialog-title"
          >
            {this.state.params.title}
          </Typography>
          <Typography
            sx={{
              mt: "40px",
              fontWeight: Fonts.SEMI_BOLD,
              fontSize: 15,
              whiteSpace: "pre-line",
              textAlign: "center"
            }}
            id="alert-dialog-title"
          >
            {this.state.params.message}
          </Typography>
        </DialogContent>
        <DialogActions
          sx={{
            display: "flex",
            pb: 5,
            px: 6
          }}
        >
          {!this.state?.params?.negative?.hide && (
            <Button
              variant="outlined"
              sx={{
                flex: 1,
                fontWeight: Fonts.MEDIUM,
                color: "var(--bg-color4)",
                borderRadius: "10px",
                borderColor: "var(--bg-color4)",
                "&:hover": {
                  borderColor: "var(--bg-color4)",
                  backgroundColor: "rgba(0, 0, 0, 0.04)"
                }
              }}
              onClick={this.handleNegative}
              color="secondary"
            >
              {this.state.params.negative?.text || (
                <IntlMessages id="common.no" />
              )}
            </Button>
          )}
          <Button
            variant="contained"
            sx={{
              flex: 1,
              borderRadius: "10px",
              boxShadow: "none",
              backgroundColor: "var(--bg-color4)",
              fontWeight: Fonts.MEDIUM,
              //hover
              "&:hover": {
                boxShadow: "none"
              }
            }}
            onClick={this.handlePositive}
            color="primary"
            autoFocus
          >
            {this.state.params.positive?.text || (
              <IntlMessages id="common.yes" />
            )}
          </Button>
        </DialogActions>
      </Dialog>
    );
  };
}
const DialogGlobal = forwardRef((_, ref: React.Ref<DialogComponent>) => {
  return <DialogComponent ref={ref} />;
});

DialogGlobal.displayName = "Dialog";

export default DialogGlobal;
