
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import PageTransition from "./components/PageTransition.jsx";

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

const router = createBrowserRouter([
  {
    element: <PageTransition />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/menu", element: <Menu /> },
      { path: "/menu-interaction", element: <MenuInteraction /> },
      { path: "/ledger", element: <Ledger /> },
      { path: "/reservation/vip", element: <VipBooking /> },
      { path: "/reservation/table", element: <TableBooking /> },
      { path: "/franchise/premium-cafe", element: <PremiumCafe /> },
      { path: "/franchise/fine-dine", element: <FineDine /> },
      { path: "/terms-and-services", element: <TermsAndServices /> },
      { path: "/refund-and-return", element: <RefundAndReturn /> },
      { path: "/privacy-policy", element: <PrivacyPolicy /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}