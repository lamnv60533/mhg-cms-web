import Box from "@mui/material/Box";
import { SxProps } from "@mui/system";
import AppErrorBoundary from "../AppErrorBoundary";
import AppSuspense from "../AppSuspense";
import AppContentViewWrapper from "./AppContentViewWrapper";

type AppContentViewProps = {
  sxStyle?: SxProps;
  routes: React.ReactElement | null;
};

const AppContentView: React.FC<AppContentViewProps> = ({ routes, sxStyle }) => {
  return (
    <AppContentViewWrapper>
      <Box
        sx={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          //p: { xs: 5, md: 7.5, xl: 12.5 },
          ...sxStyle,
        }}
        className="app-content"
      >
        <AppSuspense>
          <AppErrorBoundary>{routes}</AppErrorBoundary>
        </AppSuspense>
      </Box>
    </AppContentViewWrapper>
  );
};

export default AppContentView;
