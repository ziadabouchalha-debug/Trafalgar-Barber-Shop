import { motion } from "motion/react";

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function Logo({ className = "", size = 'md' }: LogoProps) {
  const sizes = {
    sm: "w-24",
    md: "w-36",
    lg: "w-48",
    xl: "w-80"
  };

  const logoUrl = "https://assets.cdn.filesafe.space/J7IBvPbybTH3kdJC8JRu/media/67d34c445f250ca19add0fa0.png";

  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className={`relative flex items-center justify-center ${sizes[size]} ${className}`}
    >
      <img 
        src={logoUrl} 
        alt="Trafalgar Barbershop Logo" 
        className="w-full h-auto object-contain"
        referrerPolicy="no-referrer"
      />
    </motion.div>
  );
}
