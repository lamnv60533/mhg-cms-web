// Chakra imports
import {
  Flex,
  Icon,
  Menu,
  MenuButton,
  MenuButtonProps,
  MenuItem,
  MenuItemProps,
  MenuList,
  Text,
  useColorModeValue,
  useDisclosure,
} from "@chakra-ui/react";
import { IconType } from "react-icons";
// Assets
import { MdOutlineMoreHoriz } from "react-icons/md";

export interface MenuItem {
  name: string;
  icon?: IconType;
  props?: MenuItemProps;
}
export default function SelectMenu(
  props: MenuButtonProps & { items: MenuItem[] }
) {
  const { items, ...rest } = props;

  const textColor = useColorModeValue("secondaryGray.500", "white");
  const textHover = useColorModeValue(
    { color: "secondaryGray.900", bg: "unset" },
    { color: "secondaryGray.500", bg: "unset" }
  );
  const iconColor = useColorModeValue("brand.500", "white");
  const bgList = useColorModeValue("white", "whiteAlpha.100");
  const bgShadow = useColorModeValue(
    "14px 17px 40px 4px rgba(112, 144, 176, 0.08)",
    "unset"
  );
  const bgButton = useColorModeValue("secondaryGray.300", "whiteAlpha.100");
  const bgHover = useColorModeValue(
    { bg: "secondaryGray.400" },
    { bg: "whiteAlpha.50" }
  );
  const bgFocus = useColorModeValue(
    { bg: "secondaryGray.300" },
    { bg: "whiteAlpha.100" }
  );

  // Ellipsis modals
  const {
    isOpen: isOpen1,
    onOpen: onOpen1,
    onClose: onClose1,
  } = useDisclosure();

  return (
    <Menu isOpen={isOpen1} onClose={onClose1}>
      <MenuButton
        position="absolute"
        right="15px"
        alignItems="center"
        justifyContent="center"
        bg={bgButton}
        _hover={bgHover}
        _focus={bgFocus}
        _active={bgFocus}
        w="30px"
        h="30px"
        lineHeight="100%"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onOpen1();
        }}
        borderRadius="10px"
        {...rest}
      >
        <Icon as={MdOutlineMoreHoriz} color={iconColor} w="24px" h="24px" />
      </MenuButton>
      <MenuList
        w="130px"
        minW="unset"
        maxW="200px !important"
        // border="transparent"
        backdropFilter="blur(63px)"
        bg={bgList}
        boxShadow={bgShadow}
        borderRadius="20px"
        p="15px"
      >
        {items?.map((item, index) => (
          <MenuItem
            key={"menu" + index}
            transition="0.2s linear"
            color={textColor}
            _hover={textHover}
            p="0px"
            bg="unset"
            borderRadius="8px"
            _active={{
              bg: "transparent",
            }}
            _focus={{
              bg: "transparent",
            }}
            my="5px"
            {...item.props}
          >
            <Flex align="center">
              {item.icon && <Icon as={item.icon} h="16px" w="16px" me="8px" />}
              <Text fontSize="sm" fontWeight="400">
                {item.name}
              </Text>
            </Flex>
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
}
