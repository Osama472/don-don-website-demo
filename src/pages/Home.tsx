import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  Clock, 
  Phone, 
  Instagram, 
  Facebook, 
  ChevronUp,
  Menu,
  X,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

// --- Data ---
const menuItems = [
  { id: "donburi", category: "Donburi", name: "Gyu Don", desc: "Thinly sliced beef and onion simmered in a mildly sweet sauce", price: "16.50", image: "/images/menu-donburi.png" },
  { id: "curry", category: "Curry Rice", name: "Katsu Curry", desc: "Crispy pork cutlet served with rich Japanese curry and rice", price: "18.00", image: "/images/menu-curry.png" },
  { id: "udon", category: "Udon", name: "Tempura Udon", desc: "Thick wheat noodles in a hot dashi broth topped with crispy tempura", price: "17.50", image: "/images/menu-udon.png" },
  { id: "ramen", category: "Ramen", name: "Tonkotsu Ramen", desc: "Rich pork bone broth with chashu, soft boiled egg, and bamboo shoots", price: "19.00", image: "/images/menu-ramen.png" },
  { id: "bento", category: "Bento Boxes", name: "Salmon Teriyaki Bento", desc: "Grilled salmon, rice, salad, tempura, and miso soup", price: "22.50", image: "/images/menu-bento.png" },
  { id: "sushi", category: "Sushi", name: "Assorted Sushi Platter", desc: "Chef's selection of fresh seasonal nigiri and maki rolls", price: "26.00", image: "/images/menu-sushi.png" },
];

const reviews = [
  { name: "Sarah Jenkins", text: "Absolutely incredible! The Katsu Curry reminds me of my time in Tokyo. Friendly staff and great atmosphere." },
  { name: "Michael Chen", text: "Best Donburi in Footscray hands down. The ingredients are incredibly fresh and the portions are generous." },
  { name: "Emma Robertson", text: "A hidden gem. The modern decor makes it feel premium, but the prices are so reasonable. Highly recommend!" }
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress((winScroll / height) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Thank you for reaching out. We will get back to you shortly.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="relative min-h-screen bg-background">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-primary z-50 transition-all duration-300 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-background/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className={`text-2xl font-bold tracking-tighter hover:text-primary transition-colors ${isScrolled || mobileMenuOpen ? 'text-foreground' : 'text-white'}`}>
            DON DON<span className="text-primary">.</span>
          </a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {['About', 'Menu', 'Gallery', 'Reviews', 'Location'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest ${isScrolled ? 'text-foreground' : 'text-white'}`}
              >
                {item}
              </a>
            ))}
            <a href="#menu">
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-6">
                View Menu
              </Button>
            </a>
          </div>

          {/* Mobile Nav Toggle */}
          <button 
            className={`md:hidden transition-colors ${isScrolled || mobileMenuOpen ? 'text-foreground' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-background pt-24 px-6 md:hidden flex flex-col space-y-6"
          >
            {['About', 'Menu', 'Gallery', 'Reviews', 'Location'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-medium border-b border-border pb-4"
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="Don Don Footscray Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight"
          >
            DON DON
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 mb-10 font-light"
          >
            Authentic Japanese Flavours in the Heart of Footscray
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#menu" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg">
                View Menu
              </Button>
            </a>
            <a href="https://maps.google.com/?q=59+Byron+St,+Footscray+VIC+3011,+Australia" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-full px-8 py-6 text-lg backdrop-blur-sm">
                Get Directions
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm text-primary font-bold tracking-widest uppercase mb-4">Our Story</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-6 text-foreground leading-tight">
                Crafted with <br/>Warm Hospitality.
              </h3>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Nestled in the vibrant neighborhood of Footscray, Don Don is your local destination for authentic Japanese comfort food. We believe that great meals don't need to be complicated or expensive—they just need to be made with care.
              </p>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                From our rich curries to our fresh sushi, every dish is prepared daily using high-quality ingredients. Whether you're grabbing a quick bento or settling in for a cozy dinner, expect modern minimalism paired with genuine, unpretentious service.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-secondary">5+</span>
                  <span className="text-sm text-muted-foreground uppercase tracking-wider">Years Local</span>
                </div>
                <div className="w-px h-12 bg-border"></div>
                <div className="flex flex-col">
                  <span className="text-3xl font-bold text-secondary">100%</span>
                  <span className="text-sm text-muted-foreground uppercase tracking-wider">Fresh Daily</span>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img src="/images/about.png" alt="Chef preparing food" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-2xl shadow-xl glassmorphism hidden md:block">
                <p className="text-lg font-bold text-foreground">"Authentic taste, local feel."</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm text-primary font-bold tracking-widest uppercase mb-4">Our Menu</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-foreground">A Taste of Japan</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-bold shadow-sm">
                    ${item.price}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-primary font-medium mb-1">{item.category}</p>
                  <h4 className="text-xl font-bold mb-2">{item.name}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm text-primary font-bold tracking-widest uppercase mb-4">Gallery</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-foreground">Inside Don Don</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:col-span-2 aspect-[16/9] md:aspect-auto md:h-80 rounded-2xl overflow-hidden"
            >
              <img src="/images/hero.png" alt="Restaurant Interior" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="aspect-square md:aspect-auto md:h-80 rounded-2xl overflow-hidden"
            >
              <img src="/images/gallery-1.png" alt="Pouring Broth" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="aspect-square md:aspect-auto md:h-80 rounded-2xl overflow-hidden"
            >
              <img src="/images/menu-sushi.png" alt="Sushi Platter" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="md:col-span-2 aspect-[16/9] md:aspect-auto md:h-80 rounded-2xl overflow-hidden"
            >
              <img src="/images/gallery-2.png" alt="Table Setting" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Why Dine With Us?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { title: "Fresh Ingredients", desc: "Sourced daily" },
              { title: "Authentic Recipes", desc: "Traditional methods" },
              { title: "Affordable", desc: "Great value" },
              { title: "Fast Takeaway", desc: "Ready when you are" }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <div className="w-8 h-8 rounded-full bg-primary"></div>
                </div>
                <h4 className="font-bold text-lg mb-1">{feature.title}</h4>
                <p className="text-background/70 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm text-primary font-bold tracking-widest uppercase mb-4">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-foreground">Loved by Locals</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 flex flex-col h-full"
              >
                <div className="flex text-secondary mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-muted-foreground italic mb-6 flex-grow">"{review.text}"</p>
                <p className="font-bold text-foreground">{review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section id="location" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-sm text-primary font-bold tracking-widest uppercase mb-4">Visit Us</h2>
              <h3 className="text-4xl font-bold mb-8">Drop by for a bowl.</h3>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Location</h4>
                    <p className="text-muted-foreground">59 Byron St, Footscray<br/>VIC 3011, Australia</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Hours</h4>
                    <p className="text-muted-foreground">Open Daily<br/>11:00 AM – 7:30 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Contact</h4>
                    <p className="text-muted-foreground">
                      <a href="tel:0390000000" className="hover:text-primary transition-colors">(03) 9000 0000</a>
                      <span className="text-xs ml-2 text-muted-foreground/50 border border-border px-2 py-1 rounded-full">(Placeholder)</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-10">
                <a href="tel:0390000000">
                  <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-primary/30 transition-all">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now
                  </Button>
                </a>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4 max-w-md bg-card p-6 rounded-2xl border border-border shadow-sm">
                <h4 className="font-bold text-xl mb-4">Send us a message</h4>
                <Input placeholder="Your Name" required className="bg-muted/50 border-border focus:border-primary transition-colors" />
                <Input type="email" placeholder="Email Address" required className="bg-muted/50 border-border focus:border-primary transition-colors" />
                <Textarea placeholder="Message or Inquiry" rows={4} required className="bg-muted/50 border-border focus:border-primary resize-none transition-colors" />
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white transition-colors">Send Message</Button>
              </form>
            </div>
            
            <div className="h-[400px] md:h-auto rounded-2xl overflow-hidden shadow-lg border border-border">
              {/* Google Maps Embed Placeholder for actual map */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3152.488880629631!2d144.8967913!3d-37.7994849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65de160350ab1%3A0x6b69dfc972edc7a8!2s59%20Byron%20St%2C%20Footscray%20VIC%203011%2C%20Australia!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 border-t border-background/10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2">
              <a href="#" className="text-2xl font-bold tracking-tighter mb-4 block hover:opacity-80 transition-opacity">
                DON DON<span className="text-primary">.</span>
              </a>
              <p className="text-background/70 text-sm max-w-sm leading-relaxed">
                Authentic Japanese Flavours in the Heart of Footscray. Fresh, affordable, and unpretentious.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm text-background/70">
                <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#menu" className="hover:text-primary transition-colors">Menu</a></li>
                <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
                <li><a href="#location" className="hover:text-primary transition-colors">Location</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Social</h4>
              <div className="flex space-x-4">
                <a href="#" aria-label="Instagram (Placeholder)" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" aria-label="Facebook (Placeholder)" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook size={18} />
                </a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-background/10 text-center md:text-left text-sm text-background/50 flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Don Don Footscray. All rights reserved.</p>
            <p className="mt-2 md:mt-0">
              <a href="https://maps.google.com/?q=59+Byron+St,+Footscray+VIC+3011,+Australia" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                59 Byron St, Footscray VIC 3011
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
      <AnimatePresence>
        {isScrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-primary text-white shadow-lg hover:bg-primary/90 transition-colors"
          >
            <ChevronUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
