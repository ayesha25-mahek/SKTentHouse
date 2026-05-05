import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, Minus } from 'lucide-react';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="w-24 h-24 bg-navy-lighter rounded-full flex items-center justify-center mb-6">
          <ShoppingCart className="w-12 h-12 text-gray-500" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold mb-4">Your cart is empty</h2>
        <p className="text-sm md:text-base text-gray-400 mb-8">Looks like you haven't added any items yet.</p>
        <Link to="/products" className="bg-gold text-navy px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 transition">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-16 relative">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full mix-blend-screen filter blur-[100px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full mix-blend-screen filter blur-[100px] -z-10 pointer-events-none"></div>
      <div className="flex items-center mb-8">
        <button onClick={() => navigate(-1)} className="mr-4 hover:text-gold transition">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-2xl md:text-3xl font-bold">Your Cart</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-4 p-5 bg-navy/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-lg items-center hover:border-white/10 transition-colors">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl shadow-md" />
              
              <div className="flex-grow">
                <h3 className="font-semibold text-base md:text-lg">{item.name}</h3>
                <p className="text-gold font-bold text-sm md:text-base">₹{item.price}</p>
              </div>

              <div className="flex flex-col items-end gap-3">
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-gray-400 hover:text-red-500 transition"
                >
                  <Trash2 size={18} />
                </button>
                
                <div className="flex items-center bg-white/5 rounded-xl border border-white/10 overflow-hidden">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 hover:bg-white/10 hover:text-gold transition text-gray-300"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-10 text-center text-base font-bold">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 hover:bg-white/10 hover:text-gold transition text-gray-300"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-navy/40 backdrop-blur-xl p-6 md:p-8 rounded-3xl border border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.3)] sticky top-28">
            <h3 className="text-xl md:text-2xl font-bold mb-6 border-b border-white/10 pb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Bill Summary</h3>
            
            <div className="space-y-3 mb-6 text-sm md:text-base">
              <div className="flex justify-between text-gray-300">
                <span>Items Total</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Delivery & Setup</span>
                <span className="text-green-400">To be discussed</span>
              </div>
            </div>
            
            <div className="border-t border-white/10 pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-base md:text-lg font-bold text-white">Grand Total</span>
                <span className="text-2xl md:text-3xl font-extrabold text-gold drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">₹{cartTotal}</span>
              </div>
              <p className="text-xs text-gray-400 mt-2 text-right">*Estimated total</p>
            </div>

            <Link 
              to="/checkout"
              className="w-full py-4 bg-gradient-to-r from-gold to-yellow-400 text-navy rounded-xl font-extrabold text-base md:text-lg hover:shadow-[0_0_20px_rgba(251,191,36,0.4)] transition-all transform hover:-translate-y-1 flex items-center justify-center"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add ShoppingCart import for empty state
import { ShoppingCart } from 'lucide-react';

export default CartPage;
