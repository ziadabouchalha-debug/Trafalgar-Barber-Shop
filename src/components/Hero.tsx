import { motion } from "motion/react";
import Button from "./Button";

interface HeroProps {
  title: string;
  subtitle?: string;
  image: string;
  showButton?: boolean;
  buttonText?: string;
  height?: string;
  onButtonClick?: () => void;
  href?: string;
  category?: string;
}

export default function Hero({ 
  title, 
  subtitle, 
  image, 
  showButton = true, 
  buttonText = "Book an Appointment", 
  height = "h-[80vh]",
  onButtonClick,
  href,
  category
}: HeroProps) {
  return (
    <section className={`relative w-full ${height} overflow-hidden`}>
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] hover:scale-110"
        style={{ backgroundImage: `url(${image})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center">
        {category && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold text-[10px] uppercase tracking-[0.4em] font-medium mb-4 block"
          >
            {category}
          </motion.span>
        )}
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif uppercase tracking-tight mb-6 max-w-4xl leading-tight"
        >
          {title}
        </motion.h1>
        
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xs md:text-sm uppercase tracking-[0.2em] mb-12 max-w-2xl text-white/70 leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
        
        {showButton && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button onClick={onButtonClick} href={href}>
              {buttonText}
            </Button>
          </motion.div>
        )}
      </div>
      
      {/* Bottom subtle edge */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-white/10" />
    </section>
  );
}
