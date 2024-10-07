import AppSearchBar from "@crema/components/AppSearchBar";
import AppsPagination from "@crema/components/AppsPagination";
import { RecentOrdersType } from "@crema/types/models/ecommerce/EcommerceApp";
import { alpha, Box, Hidden } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";

export const VIEW_TYPE = {
  GRID: "grid",
  LIST: "list",
};
const IconBtn = styled(IconButton)(({ theme }) => {
  return {
    color: theme.palette.text.disabled,
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
    padding: 8,
    "&:hover, &:focus": {
      color: theme.palette.primary.main,
    },
    "&.active": {
      color: theme.palette.primary.main,
    },
  };
});

type CardTableHeaderProps = {
  onSearch: (e: string) => void;
  onPageChange: (event: any, value: number) => void;
  viewType: string;
  list: RecentOrdersType[];
  totalProducts: number;
  page: number;
  setViewType: (data: string) => void;
};

const CardTableHeader: React.FC<CardTableHeaderProps> = ({
  onSearch,
  viewType,
  list,
  page,
  totalProducts,
  onPageChange,
  setViewType,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flex: 1,
        alignItems: "center",
      }}
    >
      <Box sx={{ mr: 3 }}>
        <AppSearchBar
          placeholder="Search here"
          onChange={(
            e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
          ) => onSearch(e.target.value)}
        />
      </Box>

      <Hidden smDown>
        {list?.length > 0 ? (
          <Box
            component="span"
            sx={{
              ml: { sm: "auto" },
            }}
          >
            <AppsPagination
              rowsPerPage={10}
              count={totalProducts}
              page={page}
              onPageChange={(e: any, page: number) => onPageChange(e, page)}
            />
          </Box>
        ) : null}
      </Hidden>
    </Box>
  );
};

export default CardTableHeader;
