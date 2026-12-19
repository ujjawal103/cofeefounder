import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Ledger from "./pages/Ledger.jsx";
import PolicyPage from "./pages/PolicyPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ledger" element={<Ledger />} />
        <Route
          path="/terms-and-services"
          element={
            <PolicyPage
              title="Terms and Services"
              summary="Access to Foundré digital experiences, ingredient archives, and retail offerings is governed by our standard service terms. All editorial content, photography, and specimen documentation belong to Foundré."
            />
          }
        />
        <Route
          path="/refund-and-return"
          element={
            <PolicyPage
              title="Refund and Return"
              summary="Because roasted coffee and botanical infusions are perishable, unopened retail tins may be exchanged within 7 days of delivery. Contact our brew bar team with your batch reference for assistance."
            />
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <PolicyPage
              title="Privacy Policy"
              summary="We collect only the information needed to fulfill orders, respond to inquiries, and maintain site functionality. We never sell or trade personal details with third parties."
            />
          }
        />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
