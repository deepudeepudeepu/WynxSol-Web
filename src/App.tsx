import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MeetingProvider } from "./context/MeetingContext";
import { NavigationProvider } from "./context/NavigationContext";
import { WhatsAppProvider } from "./context/WhatsAppContext";
import { AppLayout } from "./components/shell/AppLayout";
import { CompanyPage } from "./pages/CompanyPage";

const RestaurantAiPage = lazy(() =>
  import("./pages/RestaurantAiPage").then((m) => ({ default: m.RestaurantAiPage }))
);

export function App() {
  return (
    <BrowserRouter>
      <NavigationProvider>
        <WhatsAppProvider>
          <MeetingProvider>
            <Routes>
              <Route element={<AppLayout />}>
                <Route path="/" element={<CompanyPage />} />
                <Route
                  path="/restaurant-ai"
                  element={
                    <Suspense fallback={null}>
                      <RestaurantAiPage />
                    </Suspense>
                  }
                />
                <Route path="/index.html" element={<Navigate to="/" replace />} />
                <Route path="/restaurant-ai.html" element={<Navigate to="/restaurant-ai" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </MeetingProvider>
        </WhatsAppProvider>
      </NavigationProvider>
    </BrowserRouter>
  );
}

export default App;
