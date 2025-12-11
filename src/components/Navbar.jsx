import { Link, useNavigate } from "react-router-dom";
import { LogOut, PenSquare, User } from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-br from-primary-600 to-primary-500 text-white p-2 rounded-xl shadow-lg shadow-primary-500/30 transform group-hover:scale-110 transition-transform duration-300">
              <PenSquare size={22} />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent tracking-tight">
              BlogSpace
            </span>
          </Link>

          {}
          <div className="flex items-center space-x-8">
            {user ? (
              <>
                <Link
                  to="/create-blog"
                  className="hidden sm:flex items-center space-x-2 text-slate-500 hover:text-primary-600 transition-colors font-medium group"
                >
                  <PenSquare size={18} className="group-hover:-translate-y-0.5 transition-transform" />
                  <span>Write</span>
                </Link>

                <div className="flex items-center space-x-6 border-l border-slate-200 pl-8">
                  <Link
                    to="/admin/categories"
                    className="text-slate-500 hover:text-primary-600 font-medium transition-colors"
                  >
                    Admin
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-slate-500 hover:text-red-500 transition-colors group"
                  >
                    <LogOut size={18} className="group-hover:-translate-x-0.5 transition-transform" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                  <div className="h-9 w-9 bg-gradient-to-br from-primary-100 to-primary-50 rounded-full flex items-center justify-center text-primary-700 font-bold border border-primary-100 shadow-inner">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-6">
                <Link
                  to="/login"
                  className="text-slate-600 hover:text-primary-600 font-medium transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-primary-500/30 hover:shadow-primary-600/40 hover:-translate-y-0.5"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
