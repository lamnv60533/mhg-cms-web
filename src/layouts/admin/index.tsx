// Chakra imports
import { Box, Center, Flex, Portal, useDisclosure } from "@chakra-ui/react";
// Layout components
import Navbar from "@src/components/navbar/NavbarAdmin";
import Sidebar from "@src/components/sidebar/Sidebar";
import NavigateRoute, { currentPath } from "@src/providers/NavigateRoute";
import routes from "@src/routes";
import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Navigate, Route, Routes } from "react-router-dom";

const getActiveRoute = (routes: RoutesType[], currentPath: string): string => {
  const activeRoute = "Default Brand Text";
  for (let i = 0; i < routes.length; i++) {
    if (currentPath.indexOf(routes[i].layout + routes[i].path) !== -1) {
      return routes[i].name;
    }
  }

  return activeRoute;
};
// Custom Chakra theme
export default function Dashboard(props: { [x: string]: unknown }) {
  // states and functions
  const [fixed] = useState(false);

  const getRoutes = (routes: RoutesType[]) => {
    return routes.map((route: RoutesType, key: number) => {
      if (route.layout === "/admin") {
        return (
          <Route path={`${route.path}`} element={route.component} key={key} />
        );
      } else {
        return null;
      }
    });
  };

  const { onOpen } = useDisclosure();

  return (
    <Box>
      <Sidebar routes={routes} display="none" {...props} />
      <Flex
        alignItems="flex-start"
        justifyContent="flex-start"
        float="right"
        minHeight="100vh"
        height="100vh"
        overflow="auto"
        position="relative"
        maxHeight="100%"
        w={{ base: "100%", xl: "calc( 100% - 290px )" }}
        maxWidth={{ base: "100%", xl: "calc( 100% - 290px )" }}
        transition="all 0.33s cubic-bezier(0.685, 0.0473, 0.346, 1)"
        transitionDuration=".2s, .2s, .35s"
        transitionProperty="top, bottom, width"
        transitionTimingFunction="linear, linear, ease"
      >
        <Portal>
          <Box>
            <Navbar
              onOpen={onOpen}
              brandText={getActiveRoute(routes, currentPath.value)}
              fixed={fixed}
              {...props}
            />
          </Box>
        </Portal>

        <ErrorBoundary
          fallbackRender={() => <Center>Somthing went wrong</Center>}
          onError={(e) => {
            console.log("ERROR: ", e.message);
          }}
        >
          <Flex
            flex={1}
            w="100%"
            height="100%"
            mx="auto"
            p={{ base: "20px", md: "30px" }}
            minH="100vh"
            pt="100px !important"
          >
            <Routes>
              <Route element={<NavigateRoute />}>
                {getRoutes(routes)}
                <Route
                  path="/"
                  element={<Navigate to="/admin/appointments" replace />}
                />
              </Route>
            </Routes>
          </Flex>
        </ErrorBoundary>
      </Flex>
    </Box>
  );
}
