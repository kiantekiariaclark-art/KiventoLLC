import { Outlet, Link, useNavigate } from "react-router";
import { ShoppingCart, Music, Menu, X } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { useState } from "react";

export function Layout() {
  const { count } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0f0a00] text-[#f5f0e8]">
      <header className="sticky top-0 z-50 border-b border-[#2a1f0e] bg-[#0f0a00]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Music className="text-[#c8860a]" size={28} />
            <span className="font-serif text-2xl font-bold tracking-wide">Kivento</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link to="/" className="hover:text-[#c8860a] transition-colors">Home</Link>
            <Link to="/shop" className="hover:text-[#c8860a] transition-colors">Shop</Link>
            <Link to="/about" className="hover:text-[#c8860a] transition-colors">About</Link>
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={() => navigate("/cart")} className="relative p-2 hover:text-[#c8860a] transition-colors">
              <ShoppingCart size={22} />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#c8860a] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {count}
                </span>
              )}
            </button>
            <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-[#2a1f0e] px-4 py-4 flex flex-col gap-4 text-sm font-medium">
            <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-[#c8860a]">Home</Link>
            <Link to="/shop" onClick={() => setMenuOpen(false)} className="hover:text-[#c8860a]">Shop</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-[#c8860a]">About</Link>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-[#2a1f0e] mt-20 py-10 px-4 text-center text-sm text-[#a89070]">
        <p className="font-serif text-lg text-[#f5f0e8] mb-2">Kivento LLC</p>
        <p>Founded 2026 &nbsp;·&nbsp; Kiariak42@gmail.com &nbsp;·&nbsp; 336-314-7133</p>
        <p className="mt-2">© 2026 Kivento LLC. All rights reserved.</p>
      </footer>
    </div>
  );
}
