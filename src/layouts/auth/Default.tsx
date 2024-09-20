// Chakra imports
import { Flex } from "@chakra-ui/react";
import LayoutMode from "@src/components/LayoutMode/LayoutMode";
import PropTypes from "prop-types";
// Custom components
// Assets

function AuthIllustration(props: { children: JSX.Element | string }) {
  const { children } = props;
  // Chakra color mode
  return (
    <Flex position="relative" h="max-content" w="100%">
      <Flex
        w="100%"
        mx="auto"
        pt={{ sm: "50px", md: "0px" }}
        px={{ lg: "30px", xl: "0px" }}
        ps={{ xl: "70px" }}
        justifyContent="center"
        alignItems="center"
        direction="column"
      >
        {children}
      </Flex>
      <LayoutMode />
    </Flex>
  );
}

AuthIllustration.propTypes = {
  illustrationBackground: PropTypes.string,
  image: PropTypes.any,
};

export default AuthIllustration;
