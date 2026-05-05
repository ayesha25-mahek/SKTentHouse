import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { ArrowRight, PhoneCall, ShoppingBag, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

// User instructions for images:
// Put your hero slideshow images in the 'public' folder named as: hero-1.jpg, hero-2.jpg, hero-3.jpg
const heroImages = ['/hero-1.jpg', '/hero-2.jpg', '/hero-3.jpg'];

// Put your gallery images in the 'public' folder named as: gallery-1.jpg, gallery-2.jpg, gallery-3.jpg, gallery-4.jpg
const galleryImages = ['/gallery-1.jpg', '/gallery-2.jpg', '/gallery-3.jpg', '/gallery-4.jpg'];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const LandingPage = () => {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000); // Change slide every 4 seconds
    return () => clearInterval(timer);
  }, []);

  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=H.No.+12-82/1,Srinagar+Colony,Opp.+Krishnaveni+School,+Patancheru+,Sangareddy+Dist+,+502319";
  const whatsappUrl = "https://wa.me/917799108588";

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        {heroImages.map((img, index) => (
          <div 
            key={index}
            className={`absolute inset-0 z-0 bg-cover bg-center bg-no-repeat blur-[2px] transition-opacity duration-1000 ease-in-out transform scale-105 ${index === currentHeroSlide ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundImage: `url(${img})` }}
          ></div>
        ))}
        
        {/* Fallback to default hero.png if hero-1.jpg etc. are not found initially */}
        <div 
            className={`absolute inset-0 z-[-1] bg-cover bg-center bg-no-repeat blur-[2px] opacity-30`}
            style={{ backgroundImage: "url('/hero.png')" }}
        ></div>

        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/50 to-navy z-10"></div>
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-20 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.h1 variants={scaleUp} className="text-4xl md:text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-200 to-gold drop-shadow-2xl filter drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]">
            S.K Tent House
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-lg md:text-2xl mb-8 text-gray-100 font-light tracking-wide max-w-2xl mx-auto">
            "All Events, Party Orders & Stage Decoration Available"
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="tel:7799108588" className="bg-gold text-navy font-semibold px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-yellow-400 transition transform hover:scale-105 shadow-lg">
              <PhoneCall size={20} /> Call Now
            </a>
            <Link to="/products" className="bg-transparent border-2 border-gold text-gold font-semibold px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-gold/10 transition transform hover:scale-105 shadow-lg">
              <ShoppingBag size={20} /> Order Now
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-navy relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full mix-blend-screen filter blur-[100px] opacity-50 z-0"></div>
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={staggerContainer}
          className="max-w-4xl mx-auto relative z-10 bg-navy-light/40 backdrop-blur-xl border border-white/5 p-10 md:p-16 rounded-[2rem] shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] text-center"
        >
          <motion.h2 variants={slideInLeft} className="text-2xl md:text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Making Your Events Memorable</motion.h2>
          <motion.p variants={slideInRight} className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
            At <span className="text-gold font-medium">S.K Tent House</span>, we specialize in bringing your vision to life. Whether it's a grand wedding, an intimate party, or a corporate event, we ensure everything is perfectly arranged and beautifully decorated so you can focus on celebrating.
          </motion.p>
        </motion.div>
      </section>

      {/* Horizontal Swipe Products Section */}
      <section className="py-24 px-4 bg-navy-light relative overflow-hidden">
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-screen filter blur-[100px] opacity-50 z-0"></div>
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto relative z-10"
        >
          <motion.div variants={fadeInUp} className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Our <span className="text-gold">Services</span> & Items</h2>
            <div className="flex items-center text-gold bg-gold/10 px-4 py-2 rounded-full font-medium animate-pulse border border-gold/20 backdrop-blur-md">
              Swipe to explore <ArrowRight size={18} className="ml-2" />
            </div>
          </motion.div>
          
          <motion.div variants={staggerContainer} className="flex overflow-x-auto gap-8 pb-12 no-scrollbar snap-x pt-4 px-4 -mx-4">
            {products.map((item) => (
              <motion.div variants={scaleUp} key={item.id} className="snap-center shrink-0 w-80 bg-navy/60 backdrop-blur-lg rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.4)] border border-white/5 hover:border-gold/40 transition-all duration-300 group hover:-translate-y-2">
                <div className="h-60 overflow-hidden bg-navy-light flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-in-out" />
                  <span className="absolute inset-0 flex justify-center items-center text-xs text-gray-500 -z-10">Missing {item.image}</span>
                </div>
                <div className="p-6 relative z-20 bg-gradient-to-b from-transparent to-navy/90">
                  <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-gold transition-colors">{item.name}</h3>
                  <p className="text-gold font-bold text-lg mb-5">₹{item.price} <span className="text-sm font-normal text-gray-400">{item.unit}</span></p>
                  <Link to="/products" className="block w-full text-center py-3 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-xl hover:bg-gold hover:text-navy hover:border-gold transition-all duration-300 font-semibold shadow-lg">
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-4 bg-navy border-y border-white/5 relative">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-3xl bg-gold/5 rounded-full mix-blend-screen filter blur-[120px] z-0"></div>
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto relative z-10"
        >
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold to-white inline-block">Event Gallery</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-gold to-transparent mx-auto mt-6 rounded-full"></div>
          </motion.div>
          <motion.div variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {galleryImages.map((img, idx) => (
              <motion.div variants={scaleUp} key={idx} className="h-72 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.5)] border border-white/10 relative bg-navy-lighter flex items-center justify-center group cursor-pointer">
                <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out" />
                <span className="absolute text-sm text-gray-500 -z-10">Add {img} to public folder</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Footer / Contact Details */}
      <footer id="contact" className="bg-navy-light py-20 px-4 border-t border-white/5 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-navy to-transparent z-0"></div>
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10"
        >
          <motion.div variants={slideInLeft} className="bg-navy/40 backdrop-blur-md p-8 md:p-10 rounded-3xl border border-white/5 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-gold mb-6 flex items-center gap-3"><PhoneCall size={24}/> Contact Us</h3>
            <p className="text-xl text-white mb-2 font-medium">Md. Aziz Ahmed</p>
            <p className="text-gray-400 mb-6 font-light text-base md:text-lg">Business Owner</p>
            <div className="space-y-4 mb-8">
              <a href="tel:7799108588" className="flex items-center text-lg md:text-xl hover:text-gold transition group">
                <span className="font-semibold w-20 md:w-24 text-gray-300 group-hover:text-gold transition">Cell 1:</span> <span className="bg-white/5 px-3 py-2 rounded-lg border border-white/5 group-hover:border-gold/30 transition">7799108588</span>
              </a>
              <a href="tel:9000912108" className="flex items-center text-lg md:text-xl hover:text-gold transition group">
                <span className="font-semibold w-20 md:w-24 text-gray-300 group-hover:text-gold transition">Cell 2:</span> <span className="bg-white/5 px-3 py-2 rounded-lg border border-white/5 group-hover:border-gold/30 transition">9000912108</span>
              </a>
            </div>
            
            <a 
              href={whatsappUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#25D366] to-[#1DA851] text-white px-8 py-4 rounded-full font-bold hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all transform hover:-translate-y-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </motion.div>
          <motion.div variants={slideInRight} className="bg-navy/40 backdrop-blur-md p-8 md:p-10 rounded-3xl border border-white/5 shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-gold mb-6 flex items-center gap-3"><MapPin size={24} /> Location</h3>
            <div className="bg-white/5 p-5 md:p-6 rounded-2xl border border-white/5 mb-6">
              <p className="text-gray-200 text-lg md:text-xl leading-relaxed">
                H.No. 12-82/1,<br/>
                Srinagar Colony, Opp. Krishnaveni School,<br/>
                Patancheru, Sangareddy Dist,<br/>
                Pin: <span className="text-gold font-medium">502319</span>
              </p>
            </div>
            <a 
              href={googleMapsUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-transparent border-2 border-gold text-gold px-8 py-4 rounded-full font-bold hover:bg-gold hover:text-navy transition-all duration-300 shadow-[0_0_15px_rgba(251,191,36,0.1)] hover:shadow-[0_0_25px_rgba(251,191,36,0.4)]"
            >
              <MapPin size={22} />
              Get Directions on Google Maps
            </a>
          </motion.div>
        </motion.div>
        
        {/* Floating WhatsApp Logo at bottom right */}
        <a 
          href={whatsappUrl}
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#128C7E] transition transform hover:scale-110"
          title="Chat with us"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="none">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
          </svg>
        </a>
      </footer>
    </div>
  );
};

export default LandingPage;
