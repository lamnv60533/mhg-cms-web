// Chakra imports
import {
  BoxProps,
  Flex,
  FormLabel,
  forwardRef,
  Input,
  InputProps,
  Text,
} from "@chakra-ui/react";
// Custom components

const InputField = forwardRef<
  {
    label: string;
    extra?: JSX.Element;
    containerProps?: BoxProps;
    isTextArea?: boolean;
    isNumber?: boolean;
  } & InputProps,
  "div"
>(
  (
    props: {
      isNumber?: boolean;
      label: string;
      extra?: JSX.Element;
      containerProps?: BoxProps;
      isTextArea?: boolean;
    } & InputProps,
    ref
  ) => {
    const {
      containerProps,
      id,
      label,
      extra,
      placeholder,
      isNumber,
      type,
      ...rest
    } = props;
    // Chakra Color Mode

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
        <Input
          {...rest}
          ref={ref}
          type={type}
          id={id}
          color="var(--chakra-colors-main-500)"
          fontWeight="500"
          onChange={(e) => {
            if (props.onChange) {
              if (isNumber) {
                e.target.value = Number(
                  e.target.value.replace(/\D/g, "")
                ).toLocaleString();
              }
              props.onChange(e);
            }
          }}
          variant="main"
          placeholder={placeholder}
          _placeholder={{ fontWeight: "400", color: "secondaryGray.600" }}
          h="30px"
          maxH="44px"
        />
      </Flex>
    );
  }
);
export default InputField;
