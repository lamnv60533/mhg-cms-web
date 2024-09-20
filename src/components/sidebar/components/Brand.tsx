// Chakra imports
import { Divider, Flex, Text, VStack } from "@chakra-ui/react";
// Custom components

export function SidebarBrand() {
  //   Chakra color mode

  return (
    <Flex alignItems="center" flexDirection="column">
      <VStack w="100%" spacing={0}>
        <Text fontWeight="bold" fontSize="2rem">
          CMS
        </Text>
        {/* <Image src={icon} alt="Nha Khoa Minh Anh" ml="-30px" mt="-90px" /> */}
      </VStack>
      <Divider my="20px" />
    </Flex>
  );
}

export default SidebarBrand;
