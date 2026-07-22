import React from "react";
import { useParams, Link } from "react-router-dom";
import { useScrap } from "@/context/ScrapContext";
import { motion } from "motion/react";
import { 
  MapPin, 
  Clock, 
  User, 
  Star, 
  Phone, 
  MessageSquare, 
  Share2, 
  Heart,
  ArrowLeft,
  Info,
  ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ListingCard } from "@/components/ListingCard";

export const ListingDetail = () => {
  const { id } = useParams();
  const { listings, toggleSaveListing, savedListings } = useScrap();
  
  const listing = listings.find((l) => l.id === id);
  const isSaved = savedListings.includes(id || "");

  if (!listing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-display mb-4">LISTING NOT FOUND</h1>
        <Link to="/browse">
          <Button variant="outline" className="font-display tracking-widest">BACK TO BROWSE</Button>
        </Link>
      </div>
    );
  }

  const similarListings = listings.filter((l) => l.material === listing.material && l.id !== listing.id);

  return (
    <div className="min-h-screen px-6 py-12 max-w-7xl mx-auto">
      <Link to="/browse" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 font-mono text-xs tracking-widest">
        <ArrowLeft size={16} /> BACK TO BROWSE
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Gallery & Description */}
        <div className="lg:col-span-2 space-y-12">
          <div className="aspect-video rounded-2xl overflow-hidden border border-muted group relative">
            <img 
              src={listing.photos[0]} 
              alt={listing.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 right-6 flex gap-3">
              <Button variant="outline" size="icon" className="bg-background/80 backdrop-blur-sm border-muted hover:border-primary">
                <Share2 size={18} />
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className={`bg-background/80 backdrop-blur-sm border-muted hover:border-primary ${isSaved ? "text-primary border-primary" : ""}`}
                onClick={() => toggleSaveListing(listing.id)}
              >
                <Heart size={18} className={isSaved ? "fill-primary" : ""} />
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <Badge className="bg-primary text-primary-foreground font-mono text-xs uppercase px-3 py-1">
                {listing.material}
              </Badge>
              <Badge variant="outline" className="font-mono text-xs uppercase px-3 py-1 border-muted">
                {listing.condition} CONDITION
              </Badge>
              <Badge variant="outline" className="font-mono text-xs uppercase px-3 py-1 border-muted">
                {listing.quantity} {listing.unit} AVAILABLE
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl tracking-tight">{listing.title}</h1>
            
            <div className="flex items-center gap-6 text-muted-foreground font-mono text-xs tracking-widest uppercase">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-secondary" />
                <span>{listing.city}, {listing.district}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-secondary" />
                <span>POSTED {new Date(listing.postedAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="p-8 bg-surface border border-muted rounded-2xl">
              <h3 className="font-display text-2xl tracking-widest mb-4 flex items-center gap-2">
                <Info size={20} className="text-primary" /> DESCRIPTION
              </h3>
              <p className="text-muted-foreground leading-relaxed font-sans whitespace-pre-wrap">
                {listing.description}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Pricing & Seller Info */}
        <div className="space-y-8">
          <Card className="bg-surface border-muted p-8 sticky top-24">
            <div className="mb-8">
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest block mb-2">PRICE</span>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-display text-primary tracking-tighter">₹{listing.price}</span>
                <span className="font-mono text-sm text-muted-foreground uppercase">{listing.priceUnit}</span>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <Button className="w-full h-14 font-display text-xl tracking-widest bg-primary hover:bg-primary/80 group">
                <Phone size={20} className="mr-2 group-hover:rotate-12 transition-transform" /> CONTACT SELLER
              </Button>
              <Button variant="outline" className="w-full h-14 font-display text-xl tracking-widest border-muted hover:bg-background">
                <MessageSquare size={20} className="mr-2" /> CHAT NOW
              </Button>
            </div>

            <div className="pt-8 border-t border-muted">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center border border-primary/20">
                  <User size={28} className="text-secondary" />
                </div>
                <div>
                  <h4 className="font-display text-xl tracking-wide">{listing.sellerName}</h4>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="fill-primary text-primary" />
                    <span className="text-sm font-mono text-muted-foreground">{listing.sellerRating} Rating</span>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-background/50 rounded-xl border border-muted flex items-start gap-3">
                <ShieldCheck size={18} className="text-primary mt-0.5" />
                <p className="text-[10px] font-mono text-muted-foreground leading-relaxed uppercase tracking-wider">
                  VERIFIED SELLER. ALWAYS MEET IN PUBLIC PLACES AND VERIFY MATERIAL BEFORE PAYMENT.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Similar Listings */}
      {similarListings.length > 0 && (
        <section className="mt-32">
          <h2 className="text-4xl md:text-6xl mb-12">SIMILAR LISTINGS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {similarListings.slice(0, 3).map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
