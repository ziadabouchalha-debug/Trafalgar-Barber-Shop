import { motion } from "motion/react";
import Hero from "../components/Hero";
import Button from "../components/Button";
import { Scissors, Wind, User, Droplets, Heart, BabyIcon } from "lucide-react";

const services = [
  { icon: <Scissors size={24} />, name: "Standard Haircut", desc: "A basic haircut tailored to your desired length and style, ensuring a clean and polished look." },
  { icon: <Wind size={24} />, name: "Beard Trim and Shape", desc: "Precision trimming and shaping of your beard or mustache to enhance your facial features and maintain a well-groomed appearance." },
  { icon: <Droplets size={24} />, name: "Straight Razor Shave", desc: "A luxurious shave with a straight razor, hot towels, and high-quality shaving cream for an ultra-smooth finish." },
  { icon: <Wind size={24} />, name: "Hair Coloring", desc: "Professional hair coloring services to cover greys, add highlights, or completely change your hair color." },
  { icon: <Droplets size={24} />, name: "Scalp Treatment", desc: "A rejuvenating treatment that includes a scalp massage and specialized products to promote healthy hair growth and relax your pores." },
  { icon: <BabyIcon size={24} />, name: "Children's Haircut", desc: "A fun and friendly haircut experience tailored to the needs and styles of younger clients, ensuring they leave looking sharp and feeling great." },
];

export default function Services() {
  const images = {
    hero: "/assets/hero.webp",
    detail: "/assets/shave-1.jpeg"
  };

  return (
    <div className="w-full">
      <Hero 
        category="Experience"
        title="EXCEPTIONAL HAIRCUTS & STYLES"
        subtitle="Experience the best haircuts and grooming services at our barbershop."
        image={images.hero}
        href="https://trafalgar.resurva.com/book"
      />

      {/* Detail Section */}
      <section className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 space-y-8"
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-medium block">Services</span>
            <h2 className="text-4xl md:text-5xl uppercase tracking-tight">CLASSIC CUTS WITH VERSATILE STYLING</h2>
            <p className="text-sm text-white/60 tracking-wider leading-relaxed">
              From the sophisticated side part to the edgy undercut, our experienced barbers will create a look that enhances your unique style. Prices start at $25.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <div className="relative aspect-video overflow-hidden border border-white/10 group">
              <img 
                src={images.detail} 
                alt="Barber detail" 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[20px] border-black/50 pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1px bg-white/5 border border-white/5">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-black p-12 hover:bg-[#0c0c0c] transition-colors group cursor-default"
            >
              <div className="text-gold mb-8 transition-transform group-hover:scale-110 duration-500">
                {service.icon}
              </div>
              <h4 className="text-sm uppercase tracking-widest mb-4 font-serif text-gold">{service.name}</h4>
              <p className="text-[10px] text-white/50 tracking-widest leading-loose">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-black border-t border-white/5 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl uppercase tracking-widest mb-12">GET YOUR PERFECT HAIRCUT</h2>
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-12">Experience the best hair services at our barber shop</p>
          <Button href="https://trafalgar.resurva.com/book">BOOK AN APPOINTMENT</Button>
        </div>
      </section>
    </div>
  );
}
