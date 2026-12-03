import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import Layout from "./Layout";
import HomePage from "./Pages/Home";
import PropertiesPage from "./Pages/Properties";
import AboutPage from "./Pages/About";
import ServicesPage from "./Pages/Services";
import ContactPage from "./Pages/Contact";
import PropertyDetailsPage from "./Pages/PropertyDetails";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 1, refetchOnWindowFocus: false },
    mutations: { retry: 0 },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/properties" element={<PropertiesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/propertydetails" element={<PropertyDetailsPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
        <Toaster position="top-right" richColors closeButton/>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
export default App;
