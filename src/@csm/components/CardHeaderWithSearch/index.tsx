import AppSearchBar from "@crema/components/AppSearchBar";
import AppsPagination from "@crema/components/AppsPagination";
import { PER_PAGE } from "@csm/constants/AppConstant";
import { Box, Hidden } from "@mui/material";
import { useIntl } from "react-intl";

type CardTableHeaderProps = {
  onSearch: (e: string) => void;
  onPageChange: (event: any, value: number) => void;
  listLength: number;
  totalProducts: number;
  page: number;
  trailingButton?: React.ReactNode;
  isDisplaySearch?: boolean;
  perPage?: number;
};

const CardTableHeader: React.FC<CardTableHeaderProps> = ({
  onSearch,
  listLength,
  page,
  totalProducts,
  onPageChange,
  trailingButton,
  perPage,
  isDisplaySearch = true
}) => {
  const { messages } = useIntl();
  return (
    <Box
      sx={{
        display: "flex",
        flex: 1,
        alignItems: "center"
      }}
    >
      {isDisplaySearch && (
        <Box sx={{ mr: 3 }}>
          <AppSearchBar
            placeholder={messages["common.search"] as string}
            onChange={(
              e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
            ) => onSearch(e.target.value)}
          />
        </Box>
      )}

      <Box
        component="span"
        display="flex"
        minHeight={52}
        sx={{
          alignItems: "center",
          ml: { sm: "auto" }
        }}
      >
        {trailingButton}
        <Hidden smDown>
          {listLength > 0 ? (
            <Box
              component="span"
              sx={{
                minWidth: 164,
                ml: { sm: "auto" }
              }}
            >
              <AppsPagination
                rowsPerPage={perPage ?? PER_PAGE}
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
