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
      maxHeight={"100%"}
      width={"fit-content"}
      onClick={() => navigate(`/products/product-info/${data.id}`)}
    >
      <Box
        component={"img"}
        width={"fit-content"}
        src={data.img}
        alt="Product"
        sx={{ width: 50, height: 50, objectFit: "cover", mr: 2 }}
      />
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
