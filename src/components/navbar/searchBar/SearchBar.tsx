import { SearchIcon } from "@chakra-ui/icons";
import {
  IconButton,
  Input,
  InputGroup,
  InputGroupProps,
  InputLeftElement,
  useColorModeValue,
} from "@chakra-ui/react";
export function SearchBar(
  props: {
    variant?: string;
    background?: string;
    children?: JSX.Element;
    placeholder?: string;
    borderRadius?: string | number;
  } & InputGroupProps
) {
  // Pass the computed styles into the `__css` prop
  const { background, placeholder, borderRadius, ...rest } = props;
  // Chakra Color Mode
  const searchIconColor = useColorModeValue("gray.700", "white");
  const inputBg = useColorModeValue("secondaryGray.300", "navy.900");
  const inputText = useColorModeValue("gray.700", "gray.100");
  const borderColor = useColorModeValue("#E6ECFA", "rgba(135, 140, 189, 0.3)");

  return (
    <InputGroup w={{ base: "100%", md: "500px" }} {...rest} overflow="hidden">
      <InputLeftElement
        children={
          <IconButton
            aria-label="search"
            bg="inherit"
            borderRadius="inherit"
            borderLeftRadius="15px"
            _active={{
              bg: "inherit",
              transform: "none",
              borderColor: "transparent",
            }}
            _focus={{
              boxShadow: "none",
            }}
            icon={<SearchIcon color={searchIconColor} w="15px" h="15px" />}
          />
        }
      />
      <Input
        border={`1px solid ${borderColor}`}
        variant="search"
        fontSize="sm"
        bg={background ? background : inputBg}
        color={inputText}
        paddingLeft="3rem"
        fontWeight="500"
        _placeholder={{ color: "gray.400", fontSize: "14px" }}
        borderRadius={borderRadius ? borderRadius : "30px"}
        placeholder={placeholder ? placeholder : "Search..."}
      />
    </InputGroup>
  );
}
