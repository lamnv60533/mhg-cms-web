import { Icon, Text } from "@chakra-ui/react";
import "@src/assets/css/MiniCalendar.css";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
// Chakra imports
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
// Custom components
import Card from "@src/components/card/Card";
import { Value } from "node_modules/react-calendar/dist/esm/shared/types";
export default function MiniCalendar(props: {
  selectRange: boolean;
  [x: string]: unknown;
  onChange: (value: Value) => void;
  value: Value;
}) {
  const { value, selectRange, onChange, ...rest } = props;
  const handleChange = (
    value: Value
    // event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    onChange(value);
  };
  return (
    <Card
      alignItems="center"
      flexDirection="column"
      w="100%"
      maxW="max-content"
      p="20px 15px"
      h="max-content"
      justifyContent="center"
      {...rest}
    >
      <Calendar
        onChange={handleChange}
        value={value}
        selectRange={selectRange}
        view={"month"}
        tileContent={<Text color="brand.500" />}
        prevLabel={<Icon as={MdChevronLeft} w="24px" h="24px" mt="4px" />}
        nextLabel={<Icon as={MdChevronRight} w="24px" h="24px" mt="4px" />}
      />
    </Card>
  );
}
