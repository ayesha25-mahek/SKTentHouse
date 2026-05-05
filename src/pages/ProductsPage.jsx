import { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ShoppingCart, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const ProductsPage = () => {
  const { addToCart } = useCart();
  const [quantities, setQuantities] = useState(
    products.reduce((acc, p) => ({ ...acc, [p.id]: 1 }), {})
  );
  const [addedItems, setAddedItems] = useState({});

  const handleQuantityChange = (id, delta) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(1, prev[id] + delta)
    }));
  };

  const handleAddToCart = (product) => {
    addToCart(product, quantities[product.id]);
    setAddedItems({ ...addedItems, [product.id]: true });
    
    // Reset the added state after 2 seconds
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-16 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full mix-blend-screen filter blur-[120px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full mix-blend-screen filter blur-[120px] -z-10 pointer-events-none"></div>

      <motion.div 
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-white/10 pb-6 gap-4"
      >
        <motion.h1 variants={fadeInUp} className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gold">All Items & Services</motion.h1>
        <motion.div variants={fadeInUp} className="w-full md:w-auto">
          <Link to="/cart" className="bg-gradient-to-r from-gold to-yellow-400 text-navy px-6 py-3 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(251,191,36,0.4)] transition-all transform hover:-translate-y-1 flex items-center justify-center md:justify-start gap-3 w-full md:w-auto">
            <ShoppingCart size={20} /> View Cart
          </Link>
        </motion.div>
      </motion.div>

      <motion.div 
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {products.map(product => (
          <motion.div variants={fadeInUp} key={product.id} className="bg-navy/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.3)] border border-white/5 hover:border-gold/30 transition-all duration-300 group flex flex-col hover:-translate-y-1">
            <div className="h-64 relative overflow-hidden bg-navy-light">
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out" />
            </div>
            
            <div className="p-6 md:p-8 flex flex-col flex-grow justify-between bg-gradient-to-b from-transparent to-navy/40">
              <div>
                <h2 className="text-xl md:text-2xl font-bold mb-2 text-white group-hover:text-gold transition-colors">{product.name}</h2>
                <p className="text-gray-400 mb-5 text-sm md:text-base font-light leading-relaxed">{product.description}</p>
                <div className="text-2xl md:text-3xl font-extrabold text-gold mb-6 flex items-baseline gap-2">
                  ₹{product.price} <span className="text-xs md:text-sm font-medium text-gray-500 uppercase tracking-wider">{product.unit}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center mt-auto">
                <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl overflow-hidden flex-1 sm:flex-none">
                  <button 
                    onClick={() => handleQuantityChange(product.id, -1)}
                    className="p-4 hover:bg-white/10 hover:text-gold transition text-gray-300 w-12 flex justify-center"
                  >
                    <ChevronDown size={20} />
                  </button>
                  <span className="w-12 text-center font-bold text-xl">{quantities[product.id]}</span>
                  <button 
                    onClick={() => handleQuantityChange(product.id, 1)}
                    className="p-4 hover:bg-white/10 hover:text-gold transition text-gray-300 w-12 flex justify-center"
                  >
                    <ChevronUp size={20} />
                  </button>
                </div>

                <button 
                  onClick={() => handleAddToCart(product)}
                  className={`flex-1 py-4 px-6 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-3 shadow-lg ${
                    addedItems[product.id] 
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-green-500/30' 
                      : 'bg-white/5 border border-white/10 text-white hover:bg-gold hover:text-navy hover:border-gold hover:shadow-gold/20'
                  }`}
                >
                  {addedItems[product.id] ? (
                    <><CheckCircle size={22} /> Added to Cart</>
                  ) : (
                    <><ShoppingCart size={22} /> Add to Cart</>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ProductsPage;
