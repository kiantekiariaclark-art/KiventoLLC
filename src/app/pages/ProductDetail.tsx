import { useParams, Link } from "react-router";
import { products } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { ShoppingCart, ArrowLeft } from "lucide-react";

export function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="text-center py-40">
        <p className="text-[#a89070] mb-4">Product not found.</p>
        <Link to="/shop" className="text-[#c8860a] hover:underline">Back to Shop</Link>
      </div>
    );
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <Link to="/shop" className="inline-flex items-center gap-2 text-[#a89070] hover:text-[#c8860a] transition-colors mb-10">
        <ArrowLeft size={16} /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-square rounded-2xl overflow-hidden bg-[#1a1005]">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-[#c8860a] text-sm font-medium uppercase tracking-widest mb-3">{product.category}</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
          <p className="text-[#a89070] text-lg mb-8">{product.description}</p>
          <p className="text-4xl font-bold mb-8">${product.price.toLocaleString()}</p>
          <button
            onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image })}
            className="bg-[#c8860a] hover:bg-[#b07608] text-white font-semibold px-8 py-4 rounded-full transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <ShoppingCart size={20} /> Add to Cart
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="font-serif text-2xl font-bold mb-6">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map(p => (
              <Link to={`/product/${p.id}`} key={p.id} className="bg-[#1a1005] border border-[#2a1f0e] rounded-2xl overflow-hidden hover:border-[#c8860a]/50 transition-colors group">
                <div className="aspect-square overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <h3 className="font-serif font-semibold mb-1 hover:text-[#c8860a] transition-colors">{p.name}</h3>
                  <p className="text-[#c8860a] font-bold">${p.price.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
