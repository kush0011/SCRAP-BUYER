import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from './Layout.module.css'
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react'
import { 
  Home, 
  Search, 
  PlusSquare, 
  LayoutDashboard, 
  User, 
  Menu, 
  X,
  Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrap } from "@/context/ScrapContext";

export const Navbar = () => {
  const { user } = useScrap();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    const handleGlobalMouse = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      })
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('mousemove', handleGlobalMouse)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleGlobalMouse)
    }
  }, [])
const navigate = useNavigate();
  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "BROWSE", path: "/browse" },
    { name: "DASHBOARD", path: "/dashboard" },
  ];

  return (
    <nav className={`${styles.navbar} ${styles.navAnimate} fixed top-0 left-1/2  right-0 z-50 bg-background/80 backdrop-blur-md border-b border-muted px-6 py-4 flex items-center justify-between ${scrolled ? 'w-[75%]' : 'w-[100%]'}`}
    style={{ transform: `translateX(-50%) translate3d(${mousePos.x}px, ${mousePos.y}px, 0)` }}>
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-sm rotate-45 group-hover:rotate-90 transition-transform duration-500">
          <span className="text-primary-foreground font-display text-2xl -rotate-45 group-hover:-rotate-90 transition-transform duration-500">S</span>
        </div>
        <span className="font-display text-2xl tracking-tighter">SCRAPDEALER</span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link 
            key={link.path} 
            to={link.path}
            className={`font-display text-sm tracking-widest relative group ${location.pathname === link.path ? "text-primary" : "text-foreground"}`}
          >
            {link.name}
            <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-primary transition-all duration-300 ${location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"}`} />
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse" />
        </Button>
        {user ? (
          <Link to="/dashboard">
            <div className="w-10 h-10 rounded-full bg-muted border border-primary/30 flex items-center justify-center overflow-hidden hover:border-primary transition-colors">
              <User size={20} className="text-secondary" />
            </div>
          </Link>
        ) : (
          <Link to="/auth">
            <Button className="font-display tracking-widest bg-primary hover:bg-primary/80">
              LOGIN
            </Button>
              <Button className="font-display tracking-widest bg-white hover:bg-primary/80">
              SIGN UP
            </Button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export const BottomNav = () => {
  const location = useLocation();
  const navItems = [
    { icon: Home, path: "/", label: "Home" },
    { icon: Search, path: "/browse", label: "Browse" },
    { icon: LayoutDashboard, path: "/dashboard", label: "Dashboard" },
    { icon: User, path: "/auth", label: "Profile" },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-lg border-t border-muted px-6 py-3 flex items-center justify-between">
      {navItems.map((item) => (
        <Link key={item.path} to={item.path} className="flex flex-col items-center gap-1">
          <item.icon 
            size={24} 
            className={location.pathname === item.path ? "text-primary" : "text-muted-foreground"} 
          />
          <span className={`text-[10px] uppercase font-mono ${location.pathname === item.path ? "text-primary" : "text-muted-foreground"}`}>
            {item.label}
          </span>
        </Link>
      ))}
    </div>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen pt-20 pb-20 md:pb-0">
      <Navbar />
      <main>{children}</main>
      <BottomNav />
      
      <footer className="bg-surface border-t border-muted py-20 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm rotate-45">
                <span className="text-primary-foreground font-display text-xl -rotate-45">S</span>
              </div>
              <span className="font-display text-2xl tracking-tighter">SCRAPDEALER</span>
            </Link>
            <p className="text-muted-foreground max-w-md font-sans text-sm leading-relaxed">
              India's first hyper-local construction scrap marketplace. We connect buyers
              to verified scrap materials efficiently and fairly.
            </p>
          </div>
          
          <div>
            <h4 className="font-display text-lg tracking-widest mb-6">QUICK LINKS</h4>
            <ul className="space-y-4 font-mono text-xs text-muted-foreground">
              <li><Link to="/browse" className="hover:text-primary transition-colors">BROWSE LISTINGS</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">MY ACCOUNT</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">HOW IT WORKS</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg tracking-widest mb-6">CONTACT</h4>
            <ul className="space-y-4 font-mono text-xs text-muted-foreground">
              <li>SUPPORT@SCRAPDEALER.IN</li>
              <li>+91 9876X xxxxx</li>
              <li>NEW DELHI, INDIA</li>
            </ul>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden h-40">
          <h1 className="text-[20vw] font-display text-muted/5 leading-none translate-y-1/2 whitespace-nowrap">
            SCRAPDEALER SCRAPDEALER
          </h1>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-muted flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-muted-foreground tracking-widest">
          <span>© 2026 SCRAPDEALER. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-primary">PRIVACY POLICY</Link>
            <Link to="/terms" className="hover:text-primary">TERMS OF SERVICE</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
