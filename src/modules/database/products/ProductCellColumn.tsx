import { ProductDataInterface } from "@crema/types/models/products/Products";
import { Avatar, Box, Link } from "@mui/material";
import { useNavigate } from "react-router-dom";

const ProductCellColumn = ({ data }: { data: ProductDataInterface }) => {
  const navigate = useNavigate();
  return (
    <Box
      display="flex"
      alignItems="center"
      sx={{
        cursor: "pointer",
      }}
      maxHeight={"100%"}
      width={"fit-content"}
      onClick={() => navigate(`/products/product-info/${data.id}`)}
    >
      <Avatar
        src="https://example.com/non-existing-image.jpg"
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
