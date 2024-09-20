import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogCloseButton,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Button,
} from "@chakra-ui/react";
import { signal } from "@preact/signals-react";
import { Component, createRef, forwardRef } from "react";
export const alertSignal = signal<{
  show: boolean;
  message?: string;
  title?: string;
}>({
  show: false,
});

interface PromiseInfo {
  resolve?: (value: unknown) => void;
}
interface Params {
  title?: string;
  message?: string;
  negative?: {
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
export class DialogComponent extends Component<
  { ref: React.Ref<DialogComponent> },
  State
> {
  state: State = {
    show: false,
    params: {},
    getTextSanitizeHtml: () => "",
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
        resolve,
      };

      this.setState({
        show: true,
        params,
      });
    }));
  };
  unshow = () => {
    this.setState({
      show: false,
      params: {},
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
      params: {},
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
      params: {},
    });
    this.promiseInfo.resolve?.(true);
  };

  render = () => {
    return (
      <AlertDialog
        motionPreset="slideInBottom"
        leastDestructiveRef={this.cancelRef}
        onClose={this.handleNegative}
        isOpen={this.state.show}
        isCentered
      >
        <AlertDialogOverlay />
        <AlertDialogContent>
          <AlertDialogHeader>{this.state.params.title}</AlertDialogHeader>
          <AlertDialogCloseButton />
          <AlertDialogBody>{this.state.params.message}</AlertDialogBody>
          <AlertDialogFooter>
            <Button ref={this.cancelRef} onClick={this.handleNegative}>
              {this.state?.params?.negative?.text ?? "Hủy"}
            </Button>
            <Button colorScheme="red" ml={3} onClick={this.handlePositive}>
              {this.state?.params?.positive?.text ?? "Đồng ý"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  };
}
const Dialog = forwardRef((_, ref: React.Ref<DialogComponent>) => {
  return <DialogComponent ref={ref} />;
});

Dialog.displayName = "Dialog";

export default Dialog;
