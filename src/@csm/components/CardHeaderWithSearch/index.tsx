import AppSearchBar from "@crema/components/AppSearchBar";
import AppsPagination from "@crema/components/AppsPagination";
import { Box, Hidden } from "@mui/material";

type CardTableHeaderProps = {
  onSearch: (e: string) => void;
  onPageChange: (event: any, value: number) => void;
  listLength: number;
  totalProducts: number;
  page: number;
  trailingButton?: React.ReactNode;
};

const CardTableHeader: React.FC<CardTableHeaderProps> = ({
  onSearch,
  listLength,
  page,
  totalProducts,
  onPageChange,
  trailingButton,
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

      <Box
        component="span"
        display="flex"
        sx={{
          alignItems: "center",
          ml: { sm: "auto" },
        }}
      >
        {trailingButton}
        <Hidden smDown>
          {listLength > 0 ? (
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
    </Box>
  );
};

export default CardTableHeader;
