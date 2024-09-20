import {
  Center,
  CloseButton,
  Image,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  useColorModeValue,
  useDisclosure,
  WrapItem,
  WrapItemProps,
} from "@chakra-ui/react";
export interface ImagePreviewInterface {
  id: number;
  file?: File;
  preview: string;
  name?: string;
}
const ImagePreview = (
  props: {
    item: ImagePreviewInterface;
    showClose?: boolean;
    handleClickRemove?: (id: number) => void;
    enablePreview?: boolean;
  } & WrapItemProps
) => {
  const borderColor = useColorModeValue("#E6ECFA", "rgba(135, 140, 189, 0.3)");
  const {
    enablePreview,
    item,
    showClose = false,
    handleClickRemove,
    ...rest
  } = props;
  const { isOpen, onClose, onOpen } = useDisclosure();
  return (
    <>
      <WrapItem
        borderRadius="5px"
        border={`1px solid ${borderColor}`}
        w="150px"
        h="150px"
        key={"image" + item.id}
        _hover={{
          button: {
            display: "block",
          },
          borderColor: "red",
          borderRadius: "5px",
        }}
        position="relative"
        overflow="hidden"
        cursor={enablePreview ? "pointer" : "unset"}
        onClick={() => enablePreview && onOpen()}
        {...rest}
      >
        <Image w="100%" h="100%" objectFit="cover" src={item?.preview} />
        {showClose && (
          <CloseButton
            variant="outline"
            bg="rgba(255,255,255,0.5)"
            position="absolute"
            right="5px"
            display="none"
            top="5px"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleClickRemove?.(item.id);
            }}
            borderRadius="50%"
            cursor="pointer"
          />
        )}
      </WrapItem>
      {
        <Modal isOpen={isOpen} onClose={onClose} isCentered variant={"preview"}>
          <ModalOverlay />
          <ModalContent maxW="1000px" w="50%" h="60%">
            <ModalHeader position="relative">
              <CloseButton
                w="50px"
                h="50px"
                zIndex={1}
                position="absolute"
                right={5}
                onClick={onClose}
              />
            </ModalHeader>
            <ModalBody position={"relative"} borderRadius={"1.6rem"}>
              <Center
                borderRadius={"1.6rem"}
                w="100%"
                h="100%"
                overflow={"hidden"}
                bgPosition={"center"}
                bgSize={"contain"}
                bgRepeat={"no-repeat"}
                style={{
                  backgroundImage: `url("${item.preview}")`,
                }}
              ></Center>
            </ModalBody>
          </ModalContent>
        </Modal>
      }
    </>
  );
};

export default ImagePreview;
