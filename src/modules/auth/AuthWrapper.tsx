import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import BackgroundImage from "/src/assets/login/login-background.jpg";
import LogoImage from "/src/assets/login/Logo.jpg";

type AuthWrapperProps = {
  children: any;
};

const AuthWrapper: React.FC<AuthWrapperProps> = ({ children }) => {
  return (
    <Box
      position={"relative"}
      sx={{
        height: "100%",
        backgroundImage: `url(${BackgroundImage})`,
        backgroundSize: "cover"
      }}
    >
      <Box
        sx={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: { xs: "center", lg: "start" }
        }}
      >
        <Card
          sx={{
            maxWidth: "500px",
            width: { xs: "90%", sm: "70%" },
            maxHeight: "700px",
            height: { xs: "80%", sm: "70%" }, 
            minHeight: { xs: 320, sm: 450 },
            overflow: "hidden",
            position: "relative",
            display: "flex",
            left: { lg: "207px" },
            flexDirection: "column",
            borderRadius: "20px"
          }}
        >
          <Box
            sx={{
              padding: "60px 60px 0px"
            }}
          >
            <img src={LogoImage} alt="" />
            <Box>{children}</Box>
          </Box>
        </Card>
      </Box>
    </Box>
  );
};

export default AuthWrapper;
