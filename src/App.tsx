import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SearchTalent from "./pages/SearchTalent";
import BecomeProvider from "./pages/BecomeProvider";
import NotFound from "./pages/NotFound";
import ProviderProfile from "./pages/Profile/ProviderProfile";
import BusinessProfile from "./pages/Profile/BusinessProfile";
import ClientProfile from "./pages/Profile/ClientProfile";
import Join from "./pages/Join";
import Login from "./pages/Login";
import Pricing from "./pages/Pricing";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/rechercher-talent" element={<SearchTalent />} />
          <Route path="/devenir-prestataire" element={<BecomeProvider />} />

          {/* Profile Routes */}
          <Route path="/profile/provider/:id" element={<ProviderProfile />} />
          <Route path="/profile/business/:id" element={<BusinessProfile />} />
          <Route path="/profile/client/:id" element={<ClientProfile />} />

          {/* New Auth & Pricing Routes */}
          <Route path="/rejoindre" element={<Join />} />
          <Route path="/connexion" element={<Login />} />
          <Route path="/tarifs" element={<Pricing />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
