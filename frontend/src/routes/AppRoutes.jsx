import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";

import Dashboard from "../pages/Dashboard";
import Transactions from "../pages/Transactions";
import Reports from "../pages/Reports";

// Customers module
import CustomerList from "../pages/masters/customers/CustomerList";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Dashboard */}
          <Route path="/" element={<Dashboard />} />

          {/* Customers (List page with modal form inside) */}
          <Route path="/masters/customers" element={<CustomerList />} />

          {/* Transactions */}
          <Route path="/transactions" element={<Transactions />} />

          {/* Reports */}
          <Route path="/reports" element={<Reports />} />

          {/* Optional: fallback route */}
          <Route
            path="*"
            element={
              <div className="p-4 text-center text-xl">
                404 - Page Not Found
              </div>
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default AppRoutes;