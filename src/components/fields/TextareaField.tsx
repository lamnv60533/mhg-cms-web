// Chakra imports
import {
  BoxProps,
  Flex,
  FormLabel,
  forwardRef,
  Text,
  Textarea,
  TextareaProps,
} from "@chakra-ui/react";
// Custom components

const TextareaField = forwardRef<
  {
    label: string;
    extra?: JSX.Element;
    containerProps?: BoxProps;
    isTextArea?: boolean;
  } & TextareaProps,
  "div"
>(
  (
    props: {
      label: string;
      extra?: JSX.Element;
      containerProps?: BoxProps;
    } & TextareaProps,
    ref
  ) => {
    const { containerProps, id, label, extra, placeholder, ...rest } = props;

    return (
      <Flex
        direction="column"
        mt="5px"
        flex={1}
        px="0.5rem"
        {...containerProps}
      >
        <FormLabel
          display="flex"
          ms="10px"
          htmlFor={id}
          fontSize="sm"
          fontWeight="bold"
          _hover={{ cursor: "pointer" }}
        >
          {label}
          {extra && (
            <Text as="span" fontSize="sm" fontWeight="400" ms="2px">
              {extra}
            </Text>
          )}
        </FormLabel>
        <Textarea
          ref={ref}
          id={id}
          fontWeight="500"
          borderRadius={"16px"}
          _focus={{
            outline: "none",
            boxShadow: "none",
          }}
          _active={{
            outline: "none",
            boxShadow: "none",
          }}
          _focusVisible={{
            outline: "none",
            boxShadow: "none",
          }}
          color="var(--chakra-colors-main-500)"
          fontSize="sm"
          resize={"none"}
          placeholder={placeholder}
          _placeholder={{ fontWeight: "400", color: "secondaryGray.600" }}
          h="44px"
          maxH="44px"
          {...rest}
        />
      </Flex>
    );
  }
);

export default TextareaField;
