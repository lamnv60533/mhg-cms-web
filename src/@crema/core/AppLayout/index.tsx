import DialogGlobal, { dialogRef } from "@crema/components/AppConfirmDialog";
import AppContentView from "@crema/components/AppContentView";
import { Layouts } from "@crema/components/AppLayout";
import { initialUrl } from "@crema/constants/AppConst";
import { useLayoutActionsContext } from "@crema/context/AppContextProvider/LayoutContextProvider";
import { useSidebarActionsContext } from "@crema/context/AppContextProvider/SidebarContextProvider";
import generateRoutes from "@crema/helpers/RouteGenerator";
import { useAuthUser } from "@crema/hooks/AuthHooks";
import { useEffect } from "react";
import { useRoutes } from "react-router-dom";
import { useUrlSearchParams } from "use-url-search-params";
import {
  anonymousStructure,
  authorizedStructure,
  publicStructure
} from "../AppRoutes";
import routesConfig from "../AppRoutes/routeconfig";

const AppLayout = () => {
  const { user, isAuthenticated } = useAuthUser();
  const { updateNavStyle } = useLayoutActionsContext();
  const { updateMenuStyle, setSidebarBgImage } = useSidebarActionsContext();
  const AppLayout = Layouts["default"];
  const [params] = useUrlSearchParams();

  const initURL = params?.redirect ? params?.redirect : initialUrl;
  const loginUrl = `/signin?redirect=${window.location.pathname}`;
  const generatedRoutes = generateRoutes({
    isAuthenticated: isAuthenticated,
    userRole: user?.role,
    publicStructure: publicStructure(initURL as string),
    authorizedStructure: authorizedStructure(loginUrl),
    anonymousStructure: anonymousStructure(initURL as string)
  });
  const routes = useRoutes(generatedRoutes);

  useEffect(() => {
    if (params.layout) updateNavStyle(params.layout as string);
    if (params.menuStyle) updateMenuStyle(params.menuStyle as string);
    if (params.sidebarImage) setSidebarBgImage(true);
  }, [params, setSidebarBgImage, updateNavStyle, updateMenuStyle]);

  return (
    <>
      {isAuthenticated ? (
        <AppLayout routes={routes} routesConfig={routesConfig} />
      ) : (
        <AppContentView
          routes={routes}
          sxStyle={{
            p: 0
          }}
        />
      )}
      <DialogGlobal ref={dialogRef} />
    </>
  );
};

export default AppLayout;
