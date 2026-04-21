import { Link, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mastersOpen, setMastersOpen] = useState(false);
  const dropdownRef = useRef();
  const location = useLocation();

  // close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMastersOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeAll = () => {
    setMenuOpen(false);
    setMastersOpen(false);
  };

  // active link style
  const isActive = (path) =>
    location.pathname === path
      ? "text-blue-400"
      : "text-gray-200 hover:text-blue-400";

  return (
    <nav className="bg-gray-950 text-white shadow-lg border-b border-gray-800">
      
      {/* Container */}
      <div className="flex justify-between items-center px-5 py-3">

        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide text-blue-400">
          AdminPanel
        </h1>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">

          <Link to="/" className={isActive("/")} onClick={closeAll}>
            Dashboard
          </Link>

          {/* Masters */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setMastersOpen(!mastersOpen)}
              className="text-gray-200 hover:text-blue-400 transition"
            >
              Masters ▾
            </button>

            {/* Dropdown */}
            {mastersOpen && (
              <div className="absolute top-10 left-0 bg-white text-black rounded-lg shadow-xl w-48 overflow-hidden animate-fadeIn">
                
                <Link
                  to="/masters/customers"
                  onClick={closeAll}
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Customers
                </Link>

              </div>
            )}
          </div>

          <Link
            to="/transactions"
            className={isActive("/transactions")}
            onClick={closeAll}
          >
            Transactions
          </Link>

          <Link
            to="/reports"
            className={isActive("/reports")}
            onClick={closeAll}
          >
            Reports
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-5 pb-4 flex flex-col gap-4 text-sm">

          <Link to="/" className={isActive("/")} onClick={closeAll}>
            Dashboard
          </Link>

          {/* Masters Mobile */}
          <div>
            <button
              onClick={() => setMastersOpen(!mastersOpen)}
              className="text-gray-200 hover:text-blue-400"
            >
              Masters ▾
            </button>

            {mastersOpen && (
              <div className="ml-4 mt-2 flex flex-col gap-2 border-l border-gray-700 pl-3">
                <Link
                  to="/masters/customers"
                  onClick={closeAll}
                  className="text-gray-300 hover:text-blue-400"
                >
                  Customers
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/transactions"
            className={isActive("/transactions")}
            onClick={closeAll}
          >
            Transactions
          </Link>

          <Link
            to="/reports"
            className={isActive("/reports")}
            onClick={closeAll}
          >
            Reports
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;