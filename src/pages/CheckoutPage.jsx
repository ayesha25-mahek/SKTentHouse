import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ClipboardList } from 'lucide-react';

const CheckoutPage = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    partyType: 'Wedding',
    otherEventDetails: '',
    guestCount: '',
    negotiatedAmount: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construct WhatsApp Message
    let itemsText = cartItems.map(item => `- ${item.quantity}x ${item.name}: ₹${item.price * item.quantity}`).join('\n');
    let eventTypeDisplay = formData.partyType === 'Other' ? `Other (${formData.otherEventDetails})` : formData.partyType;
    
    const message = `*New Order - S.K Tent House*\n\n` +
      `*Order Details:*\n${itemsText}\n\n` +
      `*Total Amount:* ₹${cartTotal}\n` +
      `*Negotiated Amount:* ₹${formData.negotiatedAmount || 'Not specified'}\n\n` +
      `*Customer Details:*\n` +
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Address: ${formData.address}\n` +
      `Event Type: ${eventTypeDisplay}\n` +
      `Guests: ${formData.guestCount}\n`;

    const whatsappUrl = `https://wa.me/917799108588?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitted(true);
    clearCart();
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <CheckCircle className="w-24 h-24 text-green-500 mb-6" />
        <h1 className="text-4xl font-bold mb-4">Order Placed Successfully!</h1>
        <p className="text-xl text-gray-300 mb-8 max-w-lg">
          Thank you, {formData.name}. Your details have been sent via WhatsApp to our team. We will confirm the setup details with you shortly at {formData.phone}.
        </p>
        <Link to="/" className="bg-gold text-navy px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition">
          Return to Home
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    navigate('/products');
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex items-center mb-8">
        <button onClick={() => navigate(-1)} className="mr-4 hover:text-gold transition">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold">Complete Your Order</h1>
      </div>

      <div className="bg-navy-lighter rounded-2xl border border-navy-light p-6 md:p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-navy-light text-gold">
          <ClipboardList size={28} />
          <h2 className="text-2xl font-semibold">Event Details</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Full Name</label>
              <input 
                type="text" 
                name="name" 
                required 
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-navy border border-navy-light rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Phone Number</label>
              <input 
                type="tel" 
                name="phone" 
                required 
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-navy border border-navy-light rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                placeholder="+91 9876543210"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-300">Event Address</label>
            <textarea 
              name="address" 
              required 
              rows="3"
              value={formData.address}
              onChange={handleChange}
              className="w-full bg-navy border border-navy-light rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition resize-none"
              placeholder="Full address of the event venue..."
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Type of Party</label>
              <select 
                name="partyType" 
                value={formData.partyType}
                onChange={handleChange}
                className="w-full bg-navy border border-navy-light rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition appearance-none"
              >
                <option value="Wedding">Wedding</option>
                <option value="Birthday">Birthday Party</option>
                <option value="Corporate">Corporate Event</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Other">Other Event</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Estimated Guest Count</label>
              <input 
                type="number" 
                name="guestCount" 
                required 
                min="10"
                value={formData.guestCount}
                onChange={handleChange}
                className="w-full bg-navy border border-navy-light rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                placeholder="e.g., 200"
              />
            </div>
          </div>

          {formData.partyType === 'Other' && (
            <div className="space-y-2 animate-fade-in">
              <label className="block text-sm font-medium text-gray-300">Please Specify the Event</label>
              <input 
                type="text" 
                name="otherEventDetails" 
                required 
                value={formData.otherEventDetails}
                onChange={handleChange}
                className="w-full bg-navy border border-navy-light rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition"
                placeholder="E.g., Haldi ceremony, College Fest..."
              />
            </div>
          )}

          <div className="mt-10 pt-6 border-t border-navy-light">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xl">Calculated Total:</span>
              <span className="text-2xl font-bold text-gray-400 line-through">₹{cartTotal}</span>
            </div>
            
            <div className="space-y-2 mb-8 bg-navy p-4 rounded-lg border border-gold/30">
              <label className="block text-sm font-bold text-gold">Final Negotiated Amount (₹)</label>
              <p className="text-xs text-gray-400 mb-2">Please enter the total amount you agreed to pay after negotiation.</p>
              <input 
                type="number" 
                name="negotiatedAmount" 
                required 
                min="0"
                value={formData.negotiatedAmount}
                onChange={handleChange}
                className="w-full bg-navy-light border border-gold rounded-lg px-4 py-4 text-xl font-bold text-gold focus:outline-none focus:ring-2 focus:ring-gold transition"
                placeholder="₹ Final Price..."
              />
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-gold text-navy rounded-lg font-bold text-xl hover:bg-yellow-400 transition flex items-center justify-center gap-2 shadow-lg"
            >
              Complete Order & Send via WhatsApp
            </button>
            <p className="text-center text-sm text-gray-400 mt-4">
              *Payment to be made offline after confirmation.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
