import { Box, Button } from "@mui/material";

const CategorySelect = ({
  selectedItem,
  handleButtonClick,
}: {
  selectedItem: string;
  handleButtonClick: (item: string) => void;
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 5,
        padding: 2.5,
      }}
    >
      {[
        "Tất cả khoá đào tạo",
        "Chế biến gà",
        "Chế biến Bánh mì",
        "Chế biến cà phê",
        "Chế biến sinh tố",
        "Khóa đào tạo khác",
      ].map((item) => (
        <Button
          key={item}
          variant={"contained"}
          color={selectedItem === item ? "primary" : "inherit"}
          onClick={() => handleButtonClick(item)}
          sx={{
            boxShadow: "none",
            ":hover": {
              boxShadow: "none",
            },
            borderRadius: 30,

            flex: "0 1 auto",
            minWidth: 100,
          }}
        >
          {item}
        </Button>
      ))}
    </Box>
  );
};

export default CategorySelect;
