import { Link } from "react-router";
import { useCart } from "../contexts/CartContext";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from "lucide-react";

export function Cart() {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="text-center py-40">
        <ShoppingCart size={48} className="mx-auto text-[#2a1f0e] mb-4" />
        <h2 className="font-serif text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-[#a89070] mb-8">Add some instruments to get started.</p>
        <Link to="/shop" className="bg-[#c8860a] hover:bg-[#b07608] text-white font-semibold px-8 py-4 rounded-full transition-colors inline-flex items-center gap-2">
          Shop Now <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-serif text-4xl font-bold mb-10">Your Cart</h1>

      <div className="flex flex-col gap-4 mb-10">
        {items.map(item => (
          <div key={item.id} className="bg-[#1a1005] border border-[#2a1f0e] rounded-2xl p-4 flex items-center gap-4">
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h3 className="font-serif font-semibold text-lg truncate">{item.name}</h3>
              <p className="text-[#c8860a] font-bold">${item.price.toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 rounded-full border border-[#2a1f0e] hover:border-[#c8860a] flex items-center justify-center transition-colors">
                <Minus size={14} />
              </button>
              <span className="w-8 text-center font-medium">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded-full border border-[#2a1f0e] hover:border-[#c8860a] flex items-center justify-center transition-colors">
                <Plus size={14} />
              </button>
            </div>
            <p className="font-bold w-24 text-right">${(item.price * item.quantity).toLocaleString()}</p>
            <button onClick={() => removeFromCart(item.id)} className="text-[#a89070] hover:text-red-400 transition-colors ml-2">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-[#1a1005] border border-[#2a1f0e] rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <span className="text-[#a89070]">Subtotal</span>
          <span className="font-bold text-2xl">${total.toLocaleString()}</span>
        </div>
        <button className="w-full bg-[#c8860a] hover:bg-[#b07608] text-white font-semibold py-4 rounded-full transition-colors flex items-center justify-center gap-2 mb-3">
          Checkout <ArrowRight size={18} />
        </button>
        <button onClick={clearCart} className="w-full border border-[#2a1f0e] hover:border-red-400 text-[#a89070] hover:text-red-400 font-medium py-3 rounded-full transition-colors flex items-center justify-center gap-2">
          <Trash2 size={16} /> Clear Cart
        </button>
      </div>
    </div>
  );
}
