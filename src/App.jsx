import { BrowserRouter, Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import MenuInteraction from "./pages/MenuInteraction.jsx";
import Ledger from "./pages/Ledger.jsx";
import VipBooking from "./pages/VipBooking.jsx";
import TableBooking from "./pages/TableBooking.jsx";
import PremiumCafe from "./pages/PremiumCafe.jsx";
import FineDine from "./pages/FineDine.jsx";
import TermsAndServices from "./pages/TermsAndServices.jsx";
import RefundAndReturn from "./pages/RefundAndReturn.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu-interaction" element={<MenuInteraction />} />
        <Route path="/ledger" element={<Ledger />} />
        <Route path="/reservation/vip" element={<VipBooking />} />
        <Route path="/reservation/table" element={<TableBooking />} />
        <Route path="/franchise/premium-cafe" element={<PremiumCafe />} />
        <Route path="/franchise/fine-dine" element={<FineDine />} />
        <Route path="/terms-and-services" element={<TermsAndServices />} />
        <Route path="/refund-and-return" element={<RefundAndReturn />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
