/* eslint-disable */
// Chakra Imports
import { Box, Flex, Link, useColorModeValue } from "@chakra-ui/react";
import AdminNavbarLinks from "@src/components/navbar/NavbarLinksAdmin";

export default function AdminNavbar(props: {
  brandText: string;
  fixed: boolean;
  onOpen: (...args: any[]) => any;
}) {
  const { brandText } = props;

  // Here are all the props that may change depending on navbar's type or state.(secondary, variant, scrolled)
  let mainText = useColorModeValue("navy.700", "white");
  let navbarBg = useColorModeValue("rgba(244, 247, 254, 0.2)", "#4A556850");

  return (
    <Box
      position={"fixed"}
      boxShadow={"none"}
      bg={navbarBg}
      borderColor={"transparent"}
      filter={"none"}
      backdropFilter={"blur(20px)"}
      backgroundPosition="center"
      backgroundSize="cover"
      borderRadius="16px"
      borderWidth="1.5px"
      borderStyle="solid"
      transitionDelay="0s, 0s, 0s, 0s"
      transitionDuration=" 0.25s, 0.25s, 0.25s, 0s"
      transition-property="box-shadow, background-color, filter, border"
      transitionTimingFunction="linear, linear, linear, linear"
      alignItems={{ xl: "center" }}
      display={"flex"}
      minH="75px"
      justifyContent={{ xl: "center" }}
      lineHeight="25.6px"
      pb="8px"
      right={{ base: "20px", md: "30px", lg: "30px", xl: "30px" }}
      px={{
        sm: "15px",
        md: "10px",
      }}
      ps={{
        xl: "12px",
      }}
      pt="8px"
      top={{ base: "12px", md: "16px", xl: "18px" }}
      w={{
        base: "calc(100vw - 40px)",
        md: "calc(100vw - 60px)",
        lg: "calc(100vw - 60px)",
        xl: "calc(100vw - 350px)",
        "2xl": "calc(100vw - 365px)",
      }}
    >
      <Flex
        w="100%"
        justifyContent="space-between"
        alignItems={"center"}
        mb={"0px"}
      >
        {/* Here we create navbar brand, based on route name */}
        <Link
          color={mainText}
          bg="inherit"
          borderRadius="inherit"
          fontWeight="bold"
          fontSize="34px"
          _hover={{ color: { mainText } }}
          _active={{
            bg: "inherit",
            transform: "none",
            borderColor: "transparent",
          }}
          _focus={{
            boxShadow: "none",
          }}
        >
          {brandText}
        </Link>
        <Box>
          <AdminNavbarLinks onOpen={props.onOpen} fixed={props.fixed} />
        </Box>
      </Flex>
    </Box>
  );
}
