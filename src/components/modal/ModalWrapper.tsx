import {
  Button,
  CloseButton,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  ModalProps,
  useColorModeValue,
} from "@chakra-ui/react";

const ModalWrapper = (
  props: ModalProps & {
    onConfirm?: () => void;
    title: string;
    width?: string;
    height?: string;
    minWidth?: string;
    confirmTitle?: string;
    externalButton?: React.ReactNode;
  }
) => {
  const {
    confirmTitle,
    title,
    children,
    width,
    height,
    minWidth,
    ...modalProps
  } = props;
  const modalBg = useColorModeValue("white", "gray.900");

  return (
    <Modal closeOnOverlayClick={false} {...modalProps}>
      <ModalOverlay />
      <ModalContent
        bg={modalBg}
        maxH="87%"
        minW={minWidth ?? "700px"}
        width={width}
        height={height}
      >
        <ModalHeader display="flex">
          {title}
          <CloseButton
            onClick={props.onClose}
            position="absolute"
            right="0.5rem"
          ></CloseButton>
        </ModalHeader>
        <ModalBody overflowY="auto">{children}</ModalBody>
        <ModalFooter display="flex" justifyContent="center" gap="20px">
          <Button
            order={0}
            minW="6rem"
            onClick={props.onClose}
            variant="outline"
          >
            Hủy
          </Button>
          <Button
            order={1}
            type="submit"
            onClick={props.onConfirm}
            minW="6rem"
            variant="outlineAction"
          >
            {confirmTitle ?? `Tạo`}
          </Button>
          {props.externalButton}
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default ModalWrapper;
