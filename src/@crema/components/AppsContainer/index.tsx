import React, { CSSProperties, ReactNode, useEffect, useState } from "react";
import AppInfoView from "../AppInfoView";
import { Box, Button, Slide, Theme, Zoom } from "@mui/material";
import Hidden from "@mui/material/Hidden";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Card from "@mui/material/Card";

import AppSidebar from "./AppSidebar";
import { useLayoutContext } from "@crema/context/AppContextProvider/LayoutContextProvider";
import { Fonts, NavStyle } from "@crema/constants/AppEnums.ts";
import AppContainerWrapper from "./AppContainerWrapper";
import { SxProps } from "@mui/system";
import { useLocation, useNavigate } from "react-router-dom";
import Grid from "@mui/material/Grid";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import backIcon from "/assets/images/Arrow_left.svg";

type AppsContainerProps = {
  title: string | ReactNode;

  sidebarContent?: ReactNode;
  fullView?: boolean;
  children: ReactNode;
  sxStyle?: SxProps<Theme>;
  cardStyle?: CSSProperties;
  titleStyle?: CSSProperties;
  isButton?: boolean;
};

const AppsContainer: React.FC<AppsContainerProps> = (props) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isNavCollapsed, setNavCollapsed] = useState(false);
  const toggleNavCollapsed = () => {
    setNavCollapsed(!isNavCollapsed);
  };
  useEffect(() => {
    if (isNavCollapsed) setNavCollapsed(!isNavCollapsed);
  }, [pathname]);

  const { footer } = useLayoutContext();
  const { navStyle } = useLayoutContext();
  const { title, sidebarContent, fullView, children } = props;

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        margin: -4,
        padding: 4,
        ...props.sxStyle,
      }}
    >
      <Box
        sx={{
          marginTop: fullView ? 0 : -4,
          display: "flex",
          alignItems: "center",
          mb: {
            xs: fullView ? 4 : 2,
            lg: 4,
          },
          mt: {
            xs: fullView ? 0 : -4,
            lg: 0,
          },
        }}
      >
        {fullView ? null : (
          <Hidden lgUp>
            <IconButton
              edge="start"
              sx={{
                marginRight: (theme) => theme.spacing(2),
              }}
              color="inherit"
              aria-label="open drawer"
              onClick={toggleNavCollapsed}
              size="large"
            >
              <MenuIcon
                sx={{
                  width: 35,
                  height: 35,
                }}
              />
            </IconButton>
          </Hidden>
        )}
        <Zoom in style={{ transitionDelay: "300ms" }}>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box
              component="h2"
              display="flex"
              flexDirection="row"
              alignItems="center"
              sx={{
                fontSize: 16,
                color: "text.primary",
                fontWeight: Fonts.SEMI_BOLD,
                ...props.titleStyle,
              }}
              onClick={() => props.isButton && navigate(-1)}
            >
              {props.isButton && (
                <img
                  src={backIcon}
                  alt="back icon"
                  style={{ marginRight: 8 }}
                />
              )}
              {title}
            </Box>
            {props.isButton && (
              <Grid item xs={12} md={12}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Button
                    sx={{
                      position: "relative",
                      minWidth: 100,
                      borderRadius: 30,
                      borderColor: "#005CE8",
                    }}
                    color="primary"
                    variant="outlined"
                  >
                    <IntlMessages id="common.cancel" />
                  </Button>
                  <Button
                    sx={{
                      position: "relative",
                      minWidth: 100,
                      ml: 3,
                      borderRadius: 30,
                      backgroundColor: "#005CE8",
                    }}
                    variant="contained"
                    type="submit"
                  >
                    <IntlMessages id="common.save" />
                  </Button>
                </Box>
              </Grid>
            )}
          </Box>
        </Zoom>
      </Box>

      <AppContainerWrapper navStyle={navStyle as NavStyle} footer={footer}>
        {sidebarContent ? (
          <AppSidebar
            isAppDrawerOpen={isNavCollapsed}
            footer={footer}
            fullView={fullView}
            sidebarContent={sidebarContent}
            toggleNavCollapsed={toggleNavCollapsed}
          />
        ) : null}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            width: {
              xs: "100%",
              lg: `calc(100% - ${fullView ? 0 : 280}px)`,
            },
            pl: {
              lg: props.fullView ? 0 : 8,
            },
          }}
        >
          <Slide direction="left" in mountOnEnter unmountOnExit>
            <Card
              style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                ...props.cardStyle,
              }}
            >
              {children}
            </Card>
          </Slide>
          <AppInfoView />
        </Box>
      </AppContainerWrapper>
    </Box>
  );
};

export default AppsContainer;
