import React, { useState } from "react";
import { motion } from "motion/react";
import { Listing } from "@/types";
import { useScrap } from "@/context/ScrapContext";
import { Heart, MapPin, Clock, User, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ListingCardProps {
  listing: Listing;
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  const { toggleSaveListing, savedListings } = useScrap();
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const isSaved = savedListings.includes(listing.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
        rotateX: rotate.x,
        rotateY: rotate.y,
      }}
      className="tilt-card"
    >
      <Card className="overflow-hidden bg-surface border-muted group hover:border-primary/50 transition-colors">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img 
            src={listing.photos[0]} 
            alt={listing.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 image-trigger"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-3 left-3">
            <Badge className="bg-primary text-primary-foreground font-mono text-[10px] uppercase">
              {listing.material}
            </Badge>
          </div>
          <button 
            onClick={() => toggleSaveListing(listing.id)}
            className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm border border-muted hover:border-primary transition-colors z-10"
          >
            <Heart size={16} className={isSaved ? "fill-primary text-primary" : "text-foreground"} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="p-5">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-display tracking-wide group-hover:text-primary transition-colors">
              {listing.title}
            </h3>
            <div className="text-right">
              <span className="block font-mono text-lg text-primary leading-none">₹{listing.price}</span>
              <span className="font-mono text-[10px] text-muted-foreground uppercase">{listing.priceUnit}</span>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin size={14} className="text-secondary" />
              <span>{listing.city}, {listing.district}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock size={14} className="text-secondary" />
              <span>{new Date(listing.postedAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-muted">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <User size={16} className="text-secondary" />
              </div>
              <div>
                <span className="block text-xs font-medium">{listing.sellerName}</span>
                <div className="flex items-center gap-1">
                  <Star size={10} className="fill-primary text-primary" />
                  <span className="text-[10px] text-muted-foreground">{listing.sellerRating}</span>
                </div>
              </div>
            </div>
            <Link to={`/listing/${listing.id}`}>
              <Button variant="outline" size="sm" className="font-display tracking-widest text-xs hover:bg-primary hover:text-primary-foreground">
                VIEW DETAILS
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
