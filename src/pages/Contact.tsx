import { motion } from "motion/react";
import Hero from "../components/Hero";
import Button from "../components/Button";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";

function GoogleMapSection() {
  return (
    <section className="py-24 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-medium block mb-4 italic">Trafalgar Barbershop</span>
              <h2 className="text-3xl md:text-4xl uppercase tracking-widest mb-6">Visit Our Shop</h2>
              <p className="text-sm text-white/60 tracking-wider leading-relaxed max-w-md">
                We are located in the heart of Oakville, providing premium grooming services in a classic environment. 
                Street parking and dedicated spots are available for your convenience.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gold/20 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-gold" size={16} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-white mb-2">Location</h4>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/60 leading-relaxed">
                    1289 Marlborough Court, Suite 13<br />
                    Oakville, On. L6H 2R9
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <a 
                href="https://www.google.com/maps/dir//Trafalgar+Barber+Shop,+1289+Marlborough+Ct+Suite+13,+Oakville,+ON+L6H+2R9/@43.4704864,-79.6939836,17z/data=!4m8!4m7!1m0!1m5!1m1!1s0x882b5cd7bd1f51c9:0x7874f2ee409892e5!2m2!1d-79.6939836!2d43.4704864?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-gold/50 px-10 py-4 text-[10px] uppercase tracking-[0.3em] text-gold hover:bg-gold hover:text-black transition-all duration-500 font-medium"
              >
                Get Directions
              </a>
            </div>
          </motion.div>

          {/* Map Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[450px] md:h-[550px] w-full relative grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden border border-white/10 shadow-2xl group"
          >
            <div className="absolute inset-0 bg-gold/5 pointer-events-none z-10 group-hover:opacity-0 transition-opacity duration-1000" />
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2895.5262722606794!2d-79.69398360000001!3d43.4704864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b5cd7bd1f51c9%3A0x7874f2ee409892e5!2sTrafalgar%20Barber%20Shop!5e0!3m2!1sen!2sca!4v1778561339209!5m2!1sen!2sca" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Trafalgar Barber Shop Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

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
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { icon: Phone, title: "Phone", value: "905-582-6007", link: "tel:905-582-6007", delay: 0 },
              { icon: Mail, title: "Email", value: "info@trafalgarbarbershop.com", delay: 0.1, lower: true },
              { icon: MapPin, title: "Address", value: <>1289 Marlborough Court, Suite 13<br />Oakville, On. L6H 2R9</>, delay: 0.2 },
              { icon: Instagram, title: "Social", value: "@trafalgarbarbershop", link: "https://www.instagram.com/trafalgarbarbershop/", delay: 0.3 }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: item.delay }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="bg-[#0a0a0a] border border-white/5 p-8 h-full flex flex-col items-center hover:border-gold/30 transition-all duration-500 hover:-translate-y-2">
                  <div className="w-12 h-12 border border-gold/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <item.icon className="text-gold" size={18} />
                  </div>
                  <h4 className="text-[9px] uppercase tracking-[0.4em] text-gold/40 mb-3 font-semibold">{item.title}</h4>
                  {item.link ? (
                    <a 
                      href={item.link}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[10px] uppercase tracking-[0.2em] text-white/80 hover:text-white transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className={`text-[10px] uppercase tracking-[0.2em] text-white/80 leading-relaxed ${item.lower ? 'lowercase' : ''}`}>
                      {item.value}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <GoogleMapSection />
    </div>
  );
}
