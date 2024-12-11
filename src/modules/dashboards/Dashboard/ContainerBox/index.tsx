import AppCard from "@crema/components/AppCard";
import { Fonts } from "@crema/constants/AppEnums";
import IntlMessages from "@crema/helpers/IntlMessages";
import ButtonSquare from "@csm/components/Button/ButtonSquare";
import SelectionDropdown from "@csm/components/Selection/SelectionDropdown";
import { Box, BoxProps } from "@mui/material";
import { PropsWithChildren } from "react";

const ContainerBox = ({
  title,
  showFilter = true,
  filterData,
  ...props
}: PropsWithChildren &
  BoxProps & {
    showFilter?: boolean;
    title?: string;
    filterData?: { value: number; label: string }[];
  }) => {
  return (
    <AppCard
      sxStyle={{
        height: 1,
        textAlign: "left",
        display: "flex",
        flexDirection: "column"
      }}
    >
      <Box display="flex" justifyContent="space-between">
        <Box
          sx={{
            fontSize: "16px",
            fontWeight: Fonts.BOLD,
            mb: { xs: 4, md: 6 }
          }}
        >
          <IntlMessages id={title ?? "dashboard.salesDashboard"} />
        </Box>
        <Box display="flex" gap={3}>
          {showFilter && (
            <SelectionDropdown
              options={
                filterData ?? [
                  { value: 1, label: "Ngày hôm nay" },
                  { value: 2, label: "Tháng" },
                  { value: 3, label: "Năm" }
                ]
              }
              selectedItem={1}
              onChangeSelectValue={() => {}}
            />
          )}
          <ButtonSquare
            sx={{
              whiteSpace: "nowrap"
            }}
          >
            <IntlMessages id={"common.watchReport"} />
          </ButtonSquare>
        </Box>
      </Box>

      <Box display="flex" flexWrap="wrap" paddingY="30px" {...props}>
        {props.children}
      </Box>
    </AppCard>
  );
};

export default ContainerBox;
