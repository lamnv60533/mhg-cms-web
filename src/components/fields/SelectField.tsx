import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Collapse,
  Flex,
  FlexProps,
  FormLabel,
  Input,
  InputGroup,
  InputProps,
  InputRightElement,
  StackProps,
  Text,
  useColorModeValue,
  useDisclosure,
  useOutsideClick,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useMemo, useRef } from "react";

const SelectField = <
  T extends {
    id?: number;
    name?: string;
    data?: unknown;
  },
>({
  name,
  value,
  title,
  isRequired,
  options,
  inputProps,
  selectContainerProps,
  setValue,
  ...props
}: {
  name: string;
  title: string;
  isRequired?: boolean;
  value?: string;
  options: T[];
  setValue: (value: T) => void;
  inputProps?: InputProps;
  selectContainerProps?: StackProps;
} & FlexProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure({ defaultIsOpen: false });
  const ref = useRef<HTMLInputElement>(null);
  const collapseRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isOpen) {
      collapseRef.current?.focus();
    }
  }, []);
  const filterOptions = useMemo(() => {
    if (inputProps?.isReadOnly || !value?.length) return options;
    return options?.filter((item) =>
      item.name?.toLowerCase().includes(value?.toLowerCase())
    );
  }, [options, value]);
  useOutsideClick({
    ref: ref,
    handler: onClose,
  });
  const sidebarBackgroundColor = useColorModeValue("white", "gray.800");
  const borderColor = useColorModeValue("#CBD5E0", "rgba(255, 255, 255, 0.24)");

  return (
    <Flex
      px="0.5rem"
      ref={ref}
      position="relative"
      mt="5px"
      flexDir="column"
      flex={1}
      {...props}
    >
      <FormLabel
        display="flex"
        ms="10px"
        alignSelf="flex-start"
        fontSize="sm"
        fontWeight="bold"
      >
        {title}
        {isRequired && (
          <Text as="span" color="red" fontSize="sm" fontWeight="400" ms="2px">
            {"*"}
          </Text>
        )}
      </FormLabel>

      <InputGroup onClick={onOpen}>
        <Input
          color="var(--chakra-colors-main-500)"
          autoFocus={false}
          variant="main"
          _placeholder={{ fontWeight: "400", color: "secondaryGray.600" }}
          textOverflow="ellipsis"
          value={value ?? ""}
          {...inputProps}
        />
        <InputRightElement>
          <ChevronDownIcon />
        </InputRightElement>
      </InputGroup>
      <Collapse
        animateOpacity={false}
        in={isOpen && (!!filterOptions.length || !value?.length)}
        ref={collapseRef}
      >
        <VStack
          position="absolute"
          zIndex={999}
          w="100%"
          mt="1rem"
          border={`1px solid ${borderColor}`}
          background={sidebarBackgroundColor}
          borderRadius="0.8rem"
          alignItems="flex-start"
          boxShadow="0px 4px 6px -2px #10182808 , 0px 12px 16px -4px #10182814"
          p="0.6rem"
          maxH="200px"
          overflowY="auto"
          {...selectContainerProps}
        >
          {filterOptions.map((value) => (
            <Flex
              key={name + value.id}
              cursor="pointer"
              borderRadius="0.6rem"
              px="1rem"
              onClick={() => {
                setValue(value);
                onClose();
              }}
              w="100%"
              h="100%"
              alignItems="center"
              textOverflow="ellipsis"
            >
              {value.name}
            </Flex>
          ))}
        </VStack>
      </Collapse>
    </Flex>
  );
};

export default SelectField;
