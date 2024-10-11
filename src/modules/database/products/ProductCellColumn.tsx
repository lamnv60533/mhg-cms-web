import { ProductDataInterface } from "@crema/types/models/products/Products";
import { Box, Link } from "@mui/material";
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
      onClick={() => navigate(`/products/product-info/${data.id}`)}
    >
      <img width={43} src={data.img} alt="Product" />
      <Link
        sx={{
          textDecoration: "none",
        }}
      >
        {data.name}
      </Link>
    </Box>
  );
};

export default ProductCellColumn;
