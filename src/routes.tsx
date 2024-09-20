import { Icon } from "@chakra-ui/react";

// Admin Imports

import { IoClipboardOutline } from "react-icons/io5";
import { MdLock } from "react-icons/md";
import Home from "./pages/admin/home";
import SignIn from "./pages/auth/login";

// Auth Imports

const routes = [
  {
    name: "Thống kê",
    layout: "/admin",
    icon: (
      <Icon
        as={IoClipboardOutline}
        width="20px"
        height="20px"
        color="inherit"
      />
    ),
    path: "",
    component: <Home />,
  },
  {
    name: "Sign In",
    layout: "/auth",
    path: "/sign-in",
    icon: <Icon as={MdLock} width="20px" height="20px" color="inherit" />,
    component: <SignIn />,
  },
];

export default routes;
