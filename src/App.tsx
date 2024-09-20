import { ChakraProvider, createStandaloneToast } from "@chakra-ui/react";
import "@preact/signals-react/auto";
import "@src/assets/css/App.scss";
import Dialog from "@src/components/modal/AlertDialog";
import AdminLayout from "@src/layouts/admin/index";
import AuthLayout from "@src/layouts/auth/index";
import { AuthProvider } from "@src/providers/Auth";
import { ProtectedRoute } from "@src/providers/ProtectedRoute";
import { dialogRef } from "@src/ref";
import initialTheme from "@src/theme/theme"; //  { themeGreen }
import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
// Chakra imports
const { ToastContainer } = createStandaloneToast();

export default function Main(): JSX.Element {
  const [currentTheme, setCurrentTheme] = useState(initialTheme);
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
