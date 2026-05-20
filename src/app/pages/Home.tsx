import { Link } from "react-router";
import { products } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { ShoppingCart, ArrowRight } from "lucide-react";

export function Home() {
  const { addToCart } = useCart();
  const featured = products.filter(p => p.featured);

  return (
    <div>
      <section className="relative min-h-[90vh] flex items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#c8860a]/10 via-transparent to-[#0f0a00]" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-[#c8860a] text-sm font-medium tracking-widest uppercase mb-4">Welcome to Kivento</p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-6">
            Music Is More Than Sound
          </h1>
          <p className="text-[#a89070] text-lg md:text-xl max-w-xl mx-auto mb-10">
            Handpicked instruments for every player — from first-timers to seasoned performers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop" className="bg-[#c8860a] hover:bg-[#b07608] text-white font-semibold px-8 py-4 rounded-full transition-colors flex items-center justify-center gap-2">
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="border border-[#2a1f0e] hover:border-[#c8860a] text-[#f5f0e8] font-semibold px-8 py-4 rounded-full transition-colors">
              Our Story
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-2">Featured Instruments</h2>
        <p className="text-[#a89070] mb-10">Our most loved picks this season.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(product => (
            <div key={product.id} className="bg-[#1a1005] border border-[#2a1f0e] rounded-2xl overflow-hidden group hover:border-[#c8860a]/50 transition-colors">
              <Link to={`/product/${product.id}`}>
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </Link>
              <div className="p-4">
                <p className="text-[#c8860a] text-xs font-medium uppercase tracking-wider mb-1">{product.category}</p>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-serif text-lg font-semibold mb-2 hover:text-[#c8860a] transition-colors">{product.name}</h3>
                </Link>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">${product.price.toLocaleString()}</span>
                  <button
                    onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image })}
                    className="bg-[#c8860a] hover:bg-[#b07608] text-white p-2 rounded-full transition-colors"
                  >
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/shop" className="inline-flex items-center gap-2 text-[#c8860a] hover:underline font-medium">
            View all instruments <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="bg-[#1a1005] border-y border-[#2a1f0e] py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Born From a Love of Music</h2>
          <p className="text-[#a89070] text-lg mb-6">
            Kivento was founded in 2026 by a woman who fell in love with music — and with the drummer who played it.
            Every instrument we carry is chosen with that same passion.
          </p>
          <Link to="/about" className="text-[#c8860a] hover:underline font-medium inline-flex items-center gap-2">
            Read our story <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
