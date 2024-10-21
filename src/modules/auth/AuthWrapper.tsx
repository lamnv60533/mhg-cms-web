import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import BackgroundImage from "/src/assets/login/login-background.jpg";
import LogoImage from "/src/assets/login/Logo.jpg";
import { createTheme, ThemeProvider } from '@mui/material/styles';

type AuthWrapperProps = {
  children: any;
};

const theme = createTheme({
  typography: {
    fontFamily: 'Roboto',
  },
});

const AuthWrapper: React.FC<AuthWrapperProps> = ({ children }) => {
  return (
    <ThemeProvider theme={theme}>
      <Box
        position={"relative"}
        sx={{
          width: "100%",
          height: "100vh",
        }}
      >
        <Box
          component="img"
          position={"absolute"}
          sx={{
            left: 0, right: 0, top: 0, bottom: 0,
            objectFit: "cover",
            height: "100%",
            width: "100%",
          }}
          src={BackgroundImage} alt=""
        >
          {/* <img src={BackgroundImage} alt="" /> */}
        </Box>
        <Box
          sx={{
            height: "100%",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: { xs: "center", lg: "start" },
          }}
        >
          <Card
            sx={{
              maxWidth: "598px",
              width: "70%",
              maxHeight: "747px",
              height: "90%",
              minHeight: { xs: 320, sm: 450 },
              overflow: "hidden",
              position: "relative",
              display: "flex",
              left: { lg: "207px" },
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                padding: "60px 60px 0px",
              }}
            >
              <img src={LogoImage} alt="" />
              <Box>
                {children}
              </Box>
            </Box>
          </Card>
        </Box>
      </Box >
    </ThemeProvider>
  );
};

export default AuthWrapper;
