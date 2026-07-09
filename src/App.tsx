import { useEffect } from "react";
import {
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { OwnerTabBar, RoleSwitcher } from "./components/Layout";

import Landing from "./pages/Landing";
import Catalog from "./pages/Catalog";
import DressDetail from "./pages/DressDetail";
import BookingForm from "./pages/BookingForm";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";

import OwnerDashboard from "./pages/OwnerDashboard";
import OwnerCalendar from "./pages/OwnerCalendar";
import OwnerInventory from "./pages/OwnerInventory";
import OwnerNotifications from "./pages/OwnerNotifications";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function OwnerShell() {
  return (
    <div className="owner-shell">
      <div className="owner-scroll">
        <Outlet />
      </div>
      <OwnerTabBar />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/dress/:id" element={<DressDetail />} />
        <Route path="/book/:id" element={<BookingForm />} />
        <Route path="/checkout/:id" element={<Checkout />} />
        <Route path="/confirmation/:id" element={<Confirmation />} />

        <Route element={<OwnerShell />}>
          <Route path="/owner" element={<OwnerDashboard />} />
          <Route path="/owner/calendar" element={<OwnerCalendar />} />
          <Route path="/owner/inventory" element={<OwnerInventory />} />
          <Route path="/owner/notifications" element={<OwnerNotifications />} />
        </Route>
      </Routes>
      <RoleSwitcher />
    </>
  );
}
