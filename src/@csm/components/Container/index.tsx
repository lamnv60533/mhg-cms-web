import React, { CSSProperties, ReactNode, useEffect, useState } from "react";
import { Box, Button, Slide, Stack, Theme, Zoom } from "@mui/material";
import Card from "@mui/material/Card";

import Sidebar from "./Sidebar.tsx";
import { useLayoutContext } from "@crema/context/AppContextProvider/LayoutContextProvider";
import { Fonts, NavStyle } from "@crema/constants/AppEnums.ts";
import ContainerWrapper from "./ContainerWrapper.tsx";
import { SxProps } from "@mui/system";
import { useLocation, useNavigate } from "react-router-dom";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import backIcon from "/assets/images/Arrow_left.svg";
import AppInfoView from "@crema/components/AppInfoView";

type AppsContainerProps = {
  title: string | ReactNode;

  sidebarContent?: ReactNode;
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
  const { title, sidebarContent, children } = props;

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
          marginTop: 0,
          display: "flex",
          alignItems: "center",
          mb: {
            xs: 4,
            lg: 4,
          },
          mt: {
            xs: 0,
            lg: 0,
          },
        }}
      >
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
              <Stack
                flexWrap="wrap"
                justifyContent="center"
                gap={3}
                direction="row"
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
                    borderRadius: 30,
                    backgroundColor: "#005CE8",
                  }}
                  variant="contained"
                  type="submit"
                >
                  <IntlMessages id="common.save" />
                </Button>
              </Stack>
            )}
          </Box>
        </Zoom>
      </Box>

      <ContainerWrapper navStyle={navStyle as NavStyle} footer={footer}>
        {sidebarContent ? (
          <Sidebar
            isAppDrawerOpen={isNavCollapsed}
            footer={footer}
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
              lg: "100%",
            },
            pl: {
              lg: 0,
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
      </ContainerWrapper>
    </Box>
  );
};

export default AppsContainer;
