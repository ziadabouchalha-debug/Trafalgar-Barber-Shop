import { Link } from "react-router-dom";
import Logo from "./Logo";
import { Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* About */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="mb-8">
            <Logo size="sm" />
          </div>
          <p className="text-[10px] uppercase tracking-widest leading-loose text-white/50 max-w-xs mb-8">
            Our skilled barbers deliver exceptional haircuts and grooming services in a warm and inviting atmosphere.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://www.instagram.com/trafalgarbarbershop/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:border-gold transition-colors text-white/50 hover:text-gold"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>

        {/* Menu */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-gold text-[10px] uppercase tracking-[0.3em] font-medium mb-8">Menu</h4>
          <ul className="space-y-4 text-center md:text-left">
            {["Home", "About", "Services", "Contact Us"].map((item) => (
              <li key={item}>
                <Link to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`} className="text-[10px] uppercase tracking-[0.2em] hover:text-gold transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-gold text-[10px] uppercase tracking-[0.3em] font-medium mb-8">Links</h4>
          <ul className="space-y-4 text-center md:text-left">
            {["Terms of Use", "Privacy Policy", "Cookie Policy"].map((item) => (
              <li key={item}>
                <Link to="#" className="text-[10px] uppercase tracking-[0.2em] hover:text-gold transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Address */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="text-gold text-[10px] uppercase tracking-[0.3em] font-medium mb-8">Address</h4>
          <address className="not-italic space-y-4 text-[10px] uppercase tracking-[0.2em] leading-loose text-white/70">
            <p>1289 Marlborough Court, Suite 13<br />Oakville, On. L6H 2R9</p>
            <p><a href="tel:905-582-6007" className="hover:text-gold transition-colors">905-582-6007</a></p>
            <p><a href="mailto:info@trafalgarbarbershop.com" className="hover:text-gold transition-colors">info@trafalgarbarbershop.com</a></p>
          </address>
        </div>
      </div>
      
      <div className="mt-20 pt-8 border-t border-white/5 text-center">
        <p className="text-[8px] uppercase tracking-[0.3em] text-white/30">
          © 2024 Trafalgar Barbershop. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
