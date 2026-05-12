import { motion } from "motion/react";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  variant?: 'primary' | 'outline';
  type?: 'button' | 'submit';
}

export default function Button({ children, onClick, href, className = "", variant = 'primary', type = 'button' }: ButtonProps) {
  const baseStyles = "px-8 py-3 font-medium transition-all duration-300 uppercase tracking-widest text-xs inline-block text-center";
  const variants = {
    primary: "bg-gold text-black hover:bg-gold-dark",
    outline: "border border-gold text-gold hover:bg-gold hover:text-black"
  };

  const content = (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className="inline-block"
    >
      {content}
    </button>
  );
}
