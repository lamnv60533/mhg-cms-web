import { Navigate, Route, Routes } from "react-router-dom";

// Chakra imports
import { Box, useColorModeValue } from "@chakra-ui/react";

// Layout components
import routes from "@src/routes";
import { ReactNode } from "react";

// Custom Chakra theme
export default function Auth() {
  // states and functions

  const getRoutes = (routes: RoutesType[]): ReactNode => {
    return routes.map((route: RoutesType, key: number) => {
      if (route.layout === "/auth") {
        return (
          <Route path={`${route.path}`} element={route.component} key={key} />
        );
      } else {
        return null;
      }
    });
  };
  const authBg = useColorModeValue("white", "navy.900");
  return (
    <Box
      bg={authBg}
      float="right"
      minHeight="100vh"
      height="100%"
      position="relative"
      w="100%"
      transition="all 0.33s cubic-bezier(0.685, 0.0473, 0.346, 1)"
      transitionDuration=".2s, .2s, .35s"
      transitionProperty="top, bottom, width"
      transitionTimingFunction="linear, linear, ease"
    >
      <Box mx="auto" minH="100vh">
        <Routes>
          {getRoutes(routes)}
          <Route path="/" element={<Navigate to="/auth/sign-in" replace />} />
        </Routes>
      </Box>
    </Box>
  );
}
