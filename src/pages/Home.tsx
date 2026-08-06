import { motion } from "motion/react";
import Hero from "../components/Hero";
import Button from "../components/Button";
import Logo from "../components/Logo";
import { Scissors, Wind, Clock, UserCheck, Droplets, Instagram } from "lucide-react";

export default function Home() {
  const images = {
    hero: "/assets/hero.webp",
    about: "/assets/shave-1.jpeg"
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <Hero 
        title="Experience the Best Haircuts"
        subtitle="Welcome to our barbershop, where style meets tradition. Our expert barbers provide top-notch haircuts and grooming services in a relaxed and friendly environment."
        image={images.hero}
        category="Your Style Our Experience"
        href="https://trafalgar.resurva.com/book"
      />

      {/* Info Bar */}
      <section className="bg-black py-16 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <h4 className="text-gold text-[10px] uppercase tracking-[0.3em] font-medium mb-4">Address</h4>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/70">1289 Marlborough Court, Suite 13<br />Oakville, On. L6H 2R9</p>
          </div>
          <div>
            <h4 className="text-gold text-[10px] uppercase tracking-[0.3em] font-medium mb-4">Phone</h4>
            <a href="tel:905-582-6007" className="text-[10px] uppercase tracking-[0.2em] text-white/70 hover:text-gold transition-colors">905-582-6007</a>
          </div>
          <div>
            <h4 className="text-gold text-[10px] uppercase tracking-[0.3em] font-medium mb-4">Email</h4>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/70">info@trafalgarbarbershop.com</p>
          </div>
          <div>
            <h4 className="text-gold text-[10px] uppercase tracking-[0.3em] font-medium mb-4">Social</h4>
            <a 
              href="https://www.instagram.com/trafalgarbarbershop/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/70 hover:text-gold transition-colors inline-block"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* About Us Preview */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <div className="relative aspect-square overflow-hidden border border-white/10 group">
              <img 
                src={images.about} 
                alt="Barber Tools" 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[20px] border-black/50 pointer-events-none" />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 space-y-8"
          >
            <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-medium block">About Us</span>
            <h2 className="text-4xl md:text-5xl uppercase tracking-tight">EXPERIENCE OUR UNIQUE BARBER SERVICES TODAY</h2>
            <p className="text-sm text-white/60 tracking-wider leading-relaxed">
              Our experienced barbers are dedicated to providing you with a top-notch grooming experience that will leave you looking and feeling your best.
            </p>
            <Button variant="outline">MORE ABOUT US</Button>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-black overflow-hidden px-6">
        <div className="max-w-7xl mx-auto text-center mb-24">
          <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-medium block mb-4">Our Services</span>
          <h2 className="text-4xl md:text-5xl uppercase tracking-tight">EXPERIENCE THE BEST HAIR SERVICES IN TOWN</h2>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          
          {/* Left Side Services (Visible on Desktop, stacked on Mobile) */}
          <div className="flex-1 space-y-20 flex flex-col items-center lg:items-end w-full lg:w-auto">
            {[
              { 
                name: "Standard Haircut", 
                desc: "A basic haircut tailored to your desired length and style, ensuring a clean and polished look.",
                icon: <Scissors size={32} className="text-gold" />
              },
              { 
                name: "Beard Trim and Shape", 
                desc: "Precise trimming and shaping of your beard to enhance your facial features and maintain a well-groomed appearance.",
                icon: <Scissors size={32} className="text-gold rotate-90" />
              },
              { 
                name: "Straight Razor Shave", 
                desc: "A luxurious shave with a straight razor, hot towels, and high-quality shaving cream for an ultra-smooth finish.",
                icon: <Droplets size={32} className="text-gold" />
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start lg:items-center gap-6 group text-center lg:text-right"
              >
                <div className="order-2 lg:order-2 flex-grow">
                  <h4 className="text-lg md:text-xl uppercase tracking-widest text-white mb-2 group-hover:text-gold transition-colors">{service.name}</h4>
                  <p className="text-[10px] text-white/40 tracking-widest leading-loose max-w-sm mx-auto lg:ml-auto">{service.desc}</p>
                </div>
                <div className="order-1 lg:order-2 flex-shrink-0 w-16 h-16 border border-white/10 rounded-full flex items-center justify-center group-hover:border-gold transition-all duration-500 transform group-hover:scale-110">
                  {service.icon}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Central Logo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-shrink-0 my-12 lg:my-0"
          >
            <Logo size="xl" />
          </motion.div>

          {/* Right Side Services (Visible on Desktop, stacked on Mobile) */}
          <div className="flex-1 space-y-20 flex flex-col items-center lg:items-start w-full lg:w-auto">
            {[
              { 
                name: "Hair Coloring", 
                desc: "Professional hair coloring services to cover greys, add highlights, or completely change your hair color.",
                icon: <Droplets size={32} className="text-gold" />
              },
              { 
                name: "Hot Towel Shave", 
                desc: "A rejuvenating treatment that includes a scalp massage and specialized products to promote healthy hair growth and relieve dryness.",
                icon: <Wind size={32} className="text-gold" />
              },
              { 
                name: "Children's Haircut", 
                desc: "A fun and friendly haircut experience tailored to the needs and styles of younger clients, ensuring they leave looking sharp and feeling great.",
                icon: <Clock size={32} className="text-gold" />
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start lg:items-center gap-6 group text-center lg:text-left"
              >
                <div className="order-2 lg:order-1 flex-shrink-0 w-16 h-16 border border-white/10 rounded-full flex items-center justify-center group-hover:border-gold transition-all duration-500 transform group-hover:scale-110">
                  {service.icon}
                </div>
                <div className="order-1 lg:order-2 flex-grow">
                  <h4 className="text-lg md:text-xl uppercase tracking-widest text-white mb-2 group-hover:text-gold transition-colors">{service.name}</h4>
                  <p className="text-[10px] text-white/40 tracking-widest leading-loose max-w-sm mx-auto lg:mr-auto">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-32">
          <Button variant="outline">EXPLORE ALL SERVICES</Button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-medium block mb-4">Why Us</span>
          <h2 className="text-4xl md:text-5xl uppercase tracking-tight mb-20">WHY CHOOSE US</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { icon: <Scissors className="text-gold" />, title: "Unmatched Barber Skills", desc: "Experience exceptional grooming with our skilled barbers, premium products, and personalized service." },
              { icon: <Wind className="text-gold" />, title: "Relaxing Atmosphere", desc: "Enjoy a comfortable and welcoming environment while getting your haircut." },
              { icon: <UserCheck className="text-gold" />, title: "Expert Stylists", desc: "Our skilled stylists ensure you the perfect haircut tailored to your style." },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center"
              >
                <div className="mb-8 transform transition-transform hover:scale-110 duration-300">
                  {/* Mocking the icon in image */}
                  <div className="w-16 h-16 border border-white/10 rounded-full flex items-center justify-center">
                    {feature.icon}
                  </div>
                </div>
                <h4 className="text-sm uppercase tracking-widest mb-4 font-serif">{feature.title}</h4>
                <p className="text-xs text-white/50 tracking-widest max-w-[250px] leading-relaxed mx-auto">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed Placeholder */}
      <section className="py-32 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-medium block mb-4">Follow Us</span>
          <h2 className="text-2xl uppercase tracking-[0.3em]">Follow Us on Instagram</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {[
            "/assets/shave.jpeg",
            "/assets/barber3.webp",
            "/assets/hero.webp",
            "/assets/ef2aef58-b7b3-440d-9f0c-017ecbb54e54.jpeg",
            "/assets/f53c9252-5296-4ef4-bd13-69dc52d49f15.jpeg",
            "/assets/fa49577a-61cd-437a-a8eb-688af9f1408f.jpeg"
          ].map((src, i) => (
             <div key={i} className="aspect-square bg-white/5 grayscale hover:grayscale-0 transition-all duration-500 overflow-hidden cursor-pointer group">
                <img 
                  src={src} 
                  alt="Barber Shop" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
             </div>
          ))}
        </div>
      </section>
    </div>
  );
}
