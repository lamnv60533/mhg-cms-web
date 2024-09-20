import { ChakraProvider, createStandaloneToast } from "@chakra-ui/react";
import "@preact/signals-react/auto";
import { createRef, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import "../src/assets/css/App.scss";
import Dialog, { DialogComponent } from "./components/modal/AlertDialog";
import AdminLayout from "./layouts/admin/index";
import AuthLayout from "./layouts/auth/index";
import { AuthProvider } from "./providers/Auth";
import { ProtectedRoute } from "./providers/ProtectedRoute";
import initialTheme from "./theme/theme"; //  { themeGreen }
// Chakra imports
const { ToastContainer } = createStandaloneToast();
export const dialogRef = createRef<DialogComponent>();

export default function Main(): JSX.Element {
  const [currentTheme, setCurrentTheme] = useState(initialTheme);
  console.log("Main");
  return (
    <ChakraProvider
      theme={currentTheme}
      toastOptions={{
        defaultOptions: {
          position: "top",
          duration: 4000,
        },
      }}
    >
      <AuthProvider>
        <Routes>
          <Route path="auth/*" element={<AuthLayout />} />
          <Route
            path="admin/*"
            element={
              <ProtectedRoute>
                <AdminLayout theme={currentTheme} setTheme={setCurrentTheme} />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="admin" replace />} />
        </Routes>
      </AuthProvider>
      <Dialog ref={dialogRef} />
      <ToastContainer />
    </ChakraProvider>
  );
}
