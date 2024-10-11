import React, { CSSProperties, ReactNode, useEffect, useState } from "react";
import { Box, Button, Slide, Stack, Theme, Zoom } from "@mui/material";
import Card from "@mui/material/Card";
import { useLayoutContext } from "@crema/context/AppContextProvider/LayoutContextProvider";
import { Fonts, NavStyle } from "@crema/constants/AppEnums.ts";
import ContainerWrapper from "./ContainerWrapper.tsx";
import { SxProps } from "@mui/system";
import { useLocation, useNavigate } from "react-router-dom";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import backIcon from "/assets/images/Arrow_left.svg";
import { FormikProps } from "formik";
import {
  CustomerCategoryAssignForm,
  MoreInfo,
  RoleAssignForm,
  UserForm,
} from "@csm/constants/AppInterfaces.ts";

type ContainerProps = {
  title: string | ReactNode;
  children: ReactNode;
  sxStyle?: SxProps<Theme>;
  wrapperStyle?: SxProps<Theme>;
  cardStyle?: CSSProperties;
  titleStyle?: CSSProperties;
  isButton?: boolean;
  tabChildren?: ReactNode;
};

export const formRef =
  React.createRef<
    FormikProps<
      UserForm | MoreInfo | RoleAssignForm | CustomerCategoryAssignForm
    >
  >();

const Container: React.FC<ContainerProps & SxProps<Theme>> = (props) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isNavCollapsed, setNavCollapsed] = useState(false);
  useEffect(() => {
    if (isNavCollapsed) setNavCollapsed(!isNavCollapsed);
  }, [pathname]);

  const { footer } = useLayoutContext();
  const { navStyle } = useLayoutContext();
  const {
    title,
    children,
    tabChildren,
    sxStyle,
    cardStyle,
    titleStyle,
    isButton,
    ...rest
  } = props;

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        margin: -4,
        padding: 4,
        ...rest,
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
          ...sxStyle,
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
                ...titleStyle,
              }}
              onClick={() => isButton && navigate(-1)}
            >
              {isButton && (
                <img
                  src={backIcon}
                  alt="back icon"
                  style={{ marginRight: 8 }}
                />
              )}
              {title}
            </Box>
            {isButton && (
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
                  onClick={() => {
                    if (formRef.current) {
                      formRef.current?.handleSubmit();
                    }
                  }}
                >
                  <IntlMessages id="common.save" />
                </Button>
              </Stack>
            )}
          </Box>
        </Zoom>
      </Box>
      {tabChildren}

      <ContainerWrapper navStyle={navStyle as NavStyle} footer={footer}>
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
                ...cardStyle,
              }}
            >
              {children}
            </Card>
          </Slide>
        </Box>
      </ContainerWrapper>
    </Box>
  );
};

export default Container;
