import { ProductDataInterface } from "@crema/types/models/products/Products";
import { Avatar, Box, Link } from "@mui/material";

const ProductCellColumn = ({ data }: { data: ProductDataInterface }) => {
  return (
    <Box
      display="flex"
      alignItems="center"
      sx={{
        cursor: "pointer",
      }}
      maxHeight={"100%"}
      width={"fit-content"}
    >
      <Avatar
        src={data.img}
        alt="Profile Image"
        sx={{ width: 50, height: 50, objectFit: "cover", mr: 2 }}
      >
        {data.name.charAt(0)}
      </Avatar>

      <Link
        minWidth={"fit-content !important"}
        sx={{
          textDecoration: "none",
        }}
        mr="50px"
      >
        {data.name}
      </Link>
    </Box>
  );
};

export default ProductCellColumn;
