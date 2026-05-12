import { motion } from "motion/react";
import Hero from "../components/Hero";
import Button from "../components/Button";
import { Check } from "lucide-react";

export default function About() {
  const images = {
    hero: "/assets/hero.webp",
    history: "/assets/f53c9252-5296-4ef4-bd13-69dc52d49f15.jpeg",
    commitment: "/assets/fa49577a-61cd-437a-a8eb-688af9f1408f.jpeg",
    collection: [
      "/assets/shave-1.jpeg",
      "/assets/ef2aef58-b7b3-440d-9f0c-017ecbb54e54.jpeg",
      "/assets/shave.jpeg",
    ]
  };

  return (
    <div className="w-full">
      <Hero 
        title="CRAFTING STYLE AND CONFIDENCE"
        subtitle="experience the best haircuts and grooming services at our barbershop."
        image={images.hero}
        category="Excellence"
        href="https://trafalgar.resurva.com/book"
      />

      {/* History Section */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 space-y-8 order-2 md:order-1"
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-medium block">Authentic</span>
            <h2 className="text-4xl md:text-5xl uppercase tracking-tight">A RICH HISTORY OF BARBERING EXCELLENCE</h2>
            <p className="text-sm text-white/60 tracking-wider leading-relaxed">
              Our barbershop has been a pillar of the community since its founding, providing top-notch grooming services and exceptional customer experiences. Over the years, we have grown and evolved, but our commitment to delivering the finest haircuts and shaves remains unwavering.
            </p>
            <Button variant="outline" href="https://trafalgar.resurva.com/book">BOOK AN APPOINTMENT</Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 order-1 md:order-2"
          >
            <div className="relative aspect-[4/5] overflow-hidden border border-white/10 group">
              <img 
                src={images.history} 
                alt="Barber Craft" 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[20px] border-black/50 pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <div className="relative aspect-square overflow-hidden border border-white/10 group">
              <img 
                src={images.commitment} 
                alt="Commitment" 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[20px] border-black/50 pointer-events-none" />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 space-y-10"
          >
            <div>
              <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-medium block">Outstanding</span>
              <h2 className="text-4xl md:text-5xl uppercase tracking-tight mt-4">OUR COMMITMENT TO EXCELLENCE IN BARBERING</h2>
            </div>
            
            <p className="text-sm text-white/60 tracking-wider leading-relaxed">
              At our barbershop, we are dedicated to providing top-notch grooming services in a welcoming and comfortable environment. Our skilled barbers are passionate about their craft and strive to exceed our customers' expectations.
            </p>
            
            <ul className="space-y-4">
              {[
                "Swift & Expert Service",
                "24/7 Emergency Services",
                "Licensed, Insured & Bonded",
                "Guaranteed 100% Satisfaction",
                "Eco Friendly Solutions",
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-white/80">
                  <div className="w-4 h-4 rounded-full border border-gold flex items-center justify-center">
                    <Check size={10} className="text-gold" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Image Collection */}
      <section className="py-32 bg-black text-center">
        <h2 className="text-3xl uppercase tracking-[0.4em] mb-4">Image Collection</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-20">Step inside and experience our stylish barbering work.</p>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.collection.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="aspect-[4/3] overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700"
            >
              <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Meet Team CTA */}
      <section className="relative py-40 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-fixed bg-center blur-[2px] scale-110"
          style={{ backgroundImage: `url(${images.hero})` }}
        />
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl uppercase tracking-widest mb-12">MEET OUR TALENTED BARBER TEAM</h2>
          <Button href="https://trafalgar.resurva.com/book">BOOK AN APPOINTMENT</Button>
        </div>
      </section>
    </div>
  );
}
