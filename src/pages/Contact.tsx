import { motion } from "motion/react";
import Hero from "../components/Hero";
import Button from "../components/Button";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  const images = {
    hero: "/assets/hero.webp"
  };

  return (
    <div className="w-full">
      <Hero 
        category="Contact"
        title="BOOK AN APPOINTMENT WITH US TODAY!"
        subtitle="Feel free to get in touch to book an appointment with us today!"
        image={images.hero}
        href="https://trafalgar.resurva.com/book"
      />

      {/* Info Section */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-medium block">Start Your Journey</span>
          <h2 className="text-4xl md:text-5xl uppercase tracking-tight mb-8 mt-4">GET IN TOUCH</h2>
          <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-20">Have questions? Get in touch with us today.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group flex flex-col items-center"
            >
              <div className="w-16 h-16 border border-white/10 rounded-full flex items-center justify-center mb-6 group-hover:border-gold transition-colors duration-500">
                <Phone className="text-gold" size={20} />
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/80">905-582-6007</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col items-center"
            >
              <div className="w-16 h-16 border border-white/10 rounded-full flex items-center justify-center mb-6 group-hover:border-gold transition-colors duration-500">
                <Mail className="text-gold" size={20} />
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/80 lowercase">info@trafalgarbarbershop.com</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="group flex flex-col items-center"
            >
              <div className="w-16 h-16 border border-white/10 rounded-full flex items-center justify-center mb-6 group-hover:border-gold transition-colors duration-500">
                <MapPin className="text-gold" size={20} />
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/80 leading-relaxed">
                1289 Marlborough Court, Suite 13<br />
                Oakville, On. L6H 2R9
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[500px] w-full relative bg-[#0a0a0a] grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden">
        {/* In a real app we'd use Google Maps. Here we simulate it with a themed image or just a styled div */}
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('/assets/hero.webp')` }} />
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-black/80 backdrop-blur-md p-8 border border-gold text-center relative z-10">
                <h4 className="text-gold text-xs uppercase tracking-widest mb-4">Our Location</h4>
                <p className="text-[10px] uppercase tracking-widest text-white/70 mb-6">Come visit us in Oakville</p>
                <Button variant="outline" className="text-[8px]">Open in Google Maps</Button>
            </div>
        </div>
      </section>
    </div>
  );
}
