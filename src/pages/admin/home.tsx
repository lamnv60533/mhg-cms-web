import { Flex } from "@chakra-ui/react";
import CoreTable from "@src/components/table/CoreTable";

const Home = () => {
  return (
    <Flex w="100%" flexDir="column">
      <CoreTable
        tableData={[
          {
            a: "1",
            b: "2",
          },
          {
            a: "3",
            b: "4",
          },
        ]}
        defaultValue={{
          a: "1",
          b: "2",
        }}
        customColumns={{
          a: {
            width: "10%",
          },
        }}
      />
    </Flex>
  );
};

export default Home;
