import { useState } from "react";
import { Link } from "react-router";
import { products, categories } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { ShoppingCart, Search } from "lucide-react";

export function Shop() {
  const { addToCart } = useCart();
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = products.filter(p => {
    const matchCat = category === "All" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="font-serif text-4xl md:text-5xl font-bold mb-2">Shop All Instruments</h1>
      <p className="text-[#a89070] mb-10">Find your perfect sound.</p>

      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a89070]" />
          <input
            type="text"
            placeholder="Search instruments..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#1a1005] border border-[#2a1f0e] rounded-full pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#c8860a] transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                category === cat
                  ? "bg-[#c8860a] text-white"
                  : "bg-[#1a1005] border border-[#2a1f0e] hover:border-[#c8860a] text-[#f5f0e8]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-[#a89070] text-center py-20">No instruments found. Try a different search.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(product => (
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
                <p className="text-[#a89070] text-sm mb-4 line-clamp-2">{product.description}</p>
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
      )}
    </div>
  );
}
