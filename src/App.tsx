import AuthRoutes from "@crema/components/AuthRoutes";
import AppContextProvider from "@crema/context/AppContextProvider";
import InfoViewContextProvider from "@crema/context/AppContextProvider/InfoViewContextProvider";
import AppLocaleProvider from "@crema/context/AppLocaleProvider";
import AppThemeProvider from "@crema/context/AppThemeProvider";
import AppAuthProvider from "@crema/core/AppAuthProvider";
import AppLayout from "@crema/core/AppLayout";
import "@crema/mockapi";
import { GlobalStyles } from "@mui/material";

import CssBaseline from "@mui/material/CssBaseline";
import "@preact/signals-react/auto";
import { BrowserRouter } from "react-router-dom";
import "./styles/index.css";

function App() {
  return (
    <>
      <AppContextProvider>
        <AppThemeProvider>
          <AppLocaleProvider>
            <BrowserRouter>
              <InfoViewContextProvider>
                <AppAuthProvider>
                  <AuthRoutes>
                    <GlobalStyles
                      styles={{
                        "*": {
                          scrollbarWidth: "thin",
                          scrollbarColor: "rgba(0, 0, 0, 0.5) transparent",
                        },
                        "*::-webkit-scrollbar": {
                          width: "8px",
                        },
                        "*::-webkit-scrollbar-track": {
                          background: "transparent",
                        },
                        "*::-webkit-scrollbar-thumb": {
                          backgroundColor: "rgba(0, 0, 0, 0.5)",
                          borderRadius: "4px",
                          border: "2px solid transparent",
                          backgroundClip: "content-box",
                        },
                        "*::-webkit-scrollbar-thumb:hover": {
                          backgroundColor: "rgba(0, 0, 0, 0.7)",
                        },
                      }}
                    />
                    <CssBaseline />
                    <AppLayout />
                  </AuthRoutes>
                </AppAuthProvider>
              </InfoViewContextProvider>
            </BrowserRouter>
          </AppLocaleProvider>
        </AppThemeProvider>
      </AppContextProvider>
    </>
  );
}

export default App;
