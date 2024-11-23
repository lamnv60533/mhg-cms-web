import { TagTraining } from "@csm/constants/AppEnums";
import { Box, Button } from "@mui/material";

const TagFilter = ({
  selectedItem,
  handleButtonClick
}: {
  categoriesList?: { id: string | number; name: string }[];
  selectedItem: number | string;
  handleButtonClick: (id: string | number) => void;
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 5,
        paddingX: 2.5,
        paddingY: 1
      }}
    >
      {[{ value: "", label: "Tất cả tag" }, ...TagTraining].map((item) => (
        <Button
          key={item.value}
          variant={"contained"}
          color={selectedItem === item.value ? "primary" : "inherit"}
          onClick={() => handleButtonClick(item.value)}
          sx={{
            boxShadow: "none",
            ":hover": {
              boxShadow: "none"
            },
            borderRadius: 30,
            height: 25,
            flex: "0 1 auto",
            minWidth: 100
          }}
        >
          {item.label}
        </Button>
      ))}
    </Box>
  );
};

export default TagFilter;
