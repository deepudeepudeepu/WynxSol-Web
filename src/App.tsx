import { lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MeetingProvider } from "./context/MeetingContext";
import { NavigationProvider } from "./context/NavigationContext";
import { WhatsAppProvider } from "./context/WhatsAppContext";
import { AppLayout } from "./components/shell/AppLayout";

const AboutPage = lazy(() =>
  import("./pages/AboutPage").then((m) => ({ default: m.AboutPage }))
);
const CompanyPage = lazy(() =>
  import("./pages/CompanyPage").then((m) => ({ default: m.CompanyPage }))
);
const RestaurantAiPage = lazy(() =>
  import("./pages/RestaurantAiPage").then((m) => ({ default: m.RestaurantAiPage }))
);
const ServiceDetailPage = lazy(() =>
  import("./pages/ServiceDetailPage").then((m) => ({ default: m.ServiceDetailPage }))
);
const ServicesHubPage = lazy(() =>
  import("./pages/ServicesHubPage").then((m) => ({ default: m.ServicesHubPage }))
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
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesHubPage />} />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />
                <Route path="/restaurant-ai" element={<RestaurantAiPage />} />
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
