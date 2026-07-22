import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { InfiniteMenu } from "@/components/InfiniteMenu";
import { ListingCard } from "@/components/ListingCard";
import { useScrap } from "@/context/ScrapContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Recycle, Users, Map, ShieldCheck, ChevronDown } from "lucide-react";

export const Home = () => {
  const { listings } = useScrap();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Parallax and Scroll Transitions
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroContentY = useTransform(scrollY, [0, 300], [0, -60]);
  const bgScale = useTransform(scrollY, [0, 500], [1, 1.08]);
  
  // Dark Curtain slide up
  const curtainY = useTransform(scrollY, [0, 800], ["100%", "0%"]);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY;
        // Parallax effect for background image
        heroRef.current.style.backgroundPositionY = `${scrollY * 0.3}px`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stats = [
    { label: "KG SOLD", value: 12400 },
    { label: "DEALERS", value: 3200 },
    { label: "DISTRICTS", value: 48 },
    { label: "COMMISSION", value: 0, prefix: "₹" },
  ];

  const steps = [
    { 
      title: "BROWSE", 
      desc: "Explore a wide range of construction scrap materials in your district.",
      icon: Map 
    },
    { 
      title: "CONNECT LOCALLY", 
      desc: "Chat with verified sellers and negotiate the best prices.",
      icon: Users 
    },
    { 
      title: "DEAL DONE", 
      desc: "Meet up, verify the material, and complete the transaction.",
      icon: ShieldCheck 
    },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-6 bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80')",
          backgroundAttachment: "fixed"
        }}
      >
        {/* Layer 2: Dark Gradient Overlay */}
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/55 to-black/85" />
        
        {/* Layer 3: Grain Texture Overlay */}
        <div className="grain-overlay" />

        {/* Floating Abstract Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                x: [0, 30, -30, 0],
                y: [0, -40, 40, 0],
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute rounded-full blur-[80px] opacity-20"
              style={{
                width: 200 + i * 50,
                height: 200 + i * 50,
                backgroundColor: i % 2 === 0 ? "#FF6B00" : "#C8A97E",
                top: `${20 + i * 15}%`,
                left: `${10 + i * 20}%`,
              }}
            />
          ))}
        </div>

        {/* Dark Curtain Transition */}
        <motion.div 
          style={{ y: curtainY }}
          className="hero-curtain"
        />

        <motion.div 
          style={{ opacity: heroOpacity, y: heroContentY, scale: bgScale }}
          className="relative z-10 text-center max-w-5xl"
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8"
          >
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="font-mono text-[10px] text-primary tracking-widest uppercase">🔥 247 Active Listings Near You</span>
          </motion.div>

          <h1 className="text-7xl md:text-[120px] leading-[0.85] mb-8 overflow-hidden">
            {"YOUR LOCAL SCRAP. SOMEONE'S GOLD.".split(" ").map((word, i) => (
              <motion.span
                key={i}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.8 + i * 0.1, duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                className="inline-block mr-4"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <div className="flex flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-lg md:text-xl text-foreground font-serif italic mb-4 max-w-2xl mx-auto"
            >
              Find quality construction scrap in your district. Verified listings. Fair prices. Pickup-ready.
            </motion.p>
            
            {/* Animated Divider Line */}
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ delay: 1.4, duration: 1 }}
              className="h-0.5 bg-primary mb-12"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 15 }}
            className="flex items-center justify-center"
          >
            <Link to="/browse">
              <Button size="lg" className="h-16 px-12 font-display text-2xl tracking-widest bg-primary hover:bg-primary/80 group">
                BROWSE LISTINGS <ChevronDown className="ml-2 group-hover:translate-y-2 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase">SCROLL</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowRight className="rotate-90 text-primary" size={20} />
          </motion.div>
        </motion.div>
      </section>

      {/* Infinite Menu Section */}
      <section className="py-20">
        <div className="px-6 mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-4xl md:text-6xl mb-2">BROWSE BY MATERIAL</h2>
            <p className="font-serif italic text-muted-foreground">Everything from steel to plastic, sorted for you.</p>
          </div>
          <Link to="/browse" className="hidden md:block font-mono text-xs text-primary hover:underline tracking-widest">VIEW ALL CATEGORIES</Link>
        </div>
        <InfiniteMenu />
      </section>

      {/* How It Works Section */}
      <section className="py-32 px-6 bg-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl mb-4">HOW IT WORKS</h2>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-2xl bg-background border border-muted flex items-center justify-center mb-8 group-hover:border-primary group-hover:rotate-6 transition-all duration-500">
                  <step.icon size={40} className="text-primary" />
                </div>
                <h3 className="text-3xl mb-4 tracking-wider">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">{step.desc}</p>
                <span className="mt-8 font-display text-6xl text-muted/20">0{i + 1}</span>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Floating Icons Parallax (Simplified) */}
        <div className="absolute top-20 left-10 opacity-5 animate-bounce">
          <Recycle size={120} />
        </div>
        <div className="absolute bottom-20 right-10 opacity-5 animate-pulse">
          <Map size={120} />
        </div>
      </section>

      {/* Live Listings Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-5xl md:text-7xl mb-4">LIVE LISTINGS</h2>
            <p className="font-serif italic text-muted-foreground">Recently posted construction scrap in your area.</p>
          </div>
          <Link to="/browse">
            <Button variant="outline" className="font-display tracking-widest border-muted hover:bg-primary hover:text-primary-foreground">
              VIEW ALL LISTINGS
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings.slice(0, 6).map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-primary text-primary-foreground overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-5xl md:text-7xl font-display mb-2"
              >
                {stat.prefix}{stat.value.toLocaleString()}+
              </motion.div>
              <div className="font-mono text-xs tracking-[0.2em] font-bold opacity-80">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* District Map Section */}
      <section className="py-32 px-6 bg-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl mb-8">LOCAL FOCUS.<br/><span className="text-primary">NATIONWIDE REACH.</span></h2>
            <p className="text-muted-foreground mb-12 leading-relaxed">
              We're currently live in 48 districts across India, from Delhi to Bangalore. 
              Our mission is to make scrap trading as local as your neighborhood tea stall.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {["Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Pune"].map((city, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="font-mono text-sm tracking-wider uppercase">{city}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square bg-muted/20 rounded-full flex items-center justify-center border border-muted p-12">
              <Map size={300} className="text-muted/30" />
              {/* Glowing dots */}
              <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_#FF6B00] animate-pulse" />
              <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_#FF6B00] animate-pulse delay-700" />
              <div className="absolute top-1/2 right-1/2 w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_#FF6B00] animate-pulse delay-300" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
