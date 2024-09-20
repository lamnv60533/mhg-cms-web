import {
  BoxProps,
  Flex,
  Image,
  Input,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { useRef } from "react";
import { IoCloudUploadSharp } from "react-icons/io5";

const ImageUpload = ({
  imageSource,
  handleUploadImage,
  isMultible,
  boxProps,
}: {
  imageSource?: string;
  isMultible?: boolean;
  handleUploadImage: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
  boxProps?: BoxProps;
}) => {
  const borderColor = useColorModeValue("#E6ECFA", "rgba(135, 140, 189, 0.3)");
  const fileInputRef = useRef<HTMLInputElement>(null);
  return (
    <Flex
      flexDir="column"
      justifyContent="center"
      alignItems="center"
      w="100px"
      h="100px"
      cursor="pointer"
      border={`1px solid ${borderColor}`}
      onClick={() => fileInputRef.current?.click()}
      {...boxProps}
    >
      {imageSource ? (
        <Image w="100%" h="100%" objectFit="cover" src={imageSource} />
      ) : (
        <>
          <Image
            border="var(--divider)"
            w="30px"
            h="30px"
            borderRadius={"50%"}
            objectFit="cover"
            fallback={<IoCloudUploadSharp />}
            alt="avt"
          />
          <Text mt="0.5rem">Upload</Text>
        </>
      )}
      <Input
        display="none"
        accept="image/png, image/jpeg"
        type="file"
        name="upload"
        multiple={isMultible}
        ref={fileInputRef}
        onChange={(e) => {
          handleUploadImage(e);
          e.target.value = "";
        }}
      />
    </Flex>
  );
};

export default ImageUpload;
