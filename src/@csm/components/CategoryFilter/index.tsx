import { subCategories } from "@crema/hooks/useInit";
import { Box, Button } from "@mui/material";

const CategorySelect = ({
  selectedItem,
  categoriesList,
  handleButtonClick,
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
        padding: 2.5,
      }}
    >
      {(
        categoriesList ?? [
          { id: -1, name: "Tất cả khoá đào tạo" },
          ...subCategories.value.map((item) => ({
            id: item.id,
            name: item.name,
          })),
        ]
      ).map((item) => (
        <Button
          key={item.id}
          variant={"contained"}
          color={selectedItem === item.id ? "primary" : "inherit"}
          onClick={() => handleButtonClick(item.id)}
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
          {item.name}
        </Button>
      ))}
    </Box>
  );
};

export default CategorySelect;
