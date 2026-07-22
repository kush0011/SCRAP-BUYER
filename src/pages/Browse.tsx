import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useScrap } from "@/context/ScrapContext";
import { ListingCard } from "@/components/ListingCard";
import { MATERIALS, DISTRICTS } from "@/constants";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, X, SlidersHorizontal, ChevronDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Browse = () => {
  const { listings } = useScrap();
  const [search, setSearch] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const filteredListings = useMemo(() => {
    let result = listings.filter((l) => {
      const matchesSearch = l.title.toLowerCase().includes(search.toLowerCase()) || 
                           l.description.toLowerCase().includes(search.toLowerCase());
      const matchesMaterial = !selectedMaterial || l.material === selectedMaterial;
      const matchesDistrict = !selectedDistrict || l.district === selectedDistrict;
      return matchesSearch && matchesMaterial && matchesDistrict;
    });

    if (sortBy === "price-low") result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") result.sort((a, b) => b.price - a.price);
    if (sortBy === "newest") result.sort((a, b) => b.postedAt - a.postedAt);

    return result;
  }, [listings, search, selectedMaterial, selectedDistrict, sortBy]);

  return (
    <div className="min-h-screen px-6 py-12 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-6xl md:text-8xl mb-4">BROWSE SCRAP</h1>
        <p className="font-serif italic text-muted-foreground">Find the best deals on construction materials in your district.</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-12">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
          <Input 
            placeholder="Search for steel, iron, wood..." 
            className="pl-12 h-14 bg-surface border-muted focus:border-primary transition-all text-lg font-sans"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button 
          variant="outline" 
          className="h-14 px-8 font-display tracking-widest border-muted hover:bg-surface md:hidden"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={20} className="mr-2" /> FILTERS
        </Button>
        <div className="hidden md:flex gap-4">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[200px] h-14 bg-surface border-muted">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent className="bg-surface border-muted">
              <SelectItem value="newest">NEWEST FIRST</SelectItem>
              <SelectItem value="price-low">PRICE: LOW TO HIGH</SelectItem>
              <SelectItem value="price-high">PRICE: HIGH TO LOW</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden md:block w-64 space-y-10">
          <div>
            <h3 className="font-display text-xl tracking-widest mb-6 border-b border-muted pb-2">MATERIAL</h3>
            <div className="flex flex-wrap gap-2">
              <Badge 
                variant={selectedMaterial === null ? "default" : "outline"}
                className="cursor-pointer font-mono text-[10px] py-1.5 px-3"
                onClick={() => setSelectedMaterial(null)}
              >
                ALL
              </Badge>
              {MATERIALS.map((m) => (
                <Badge 
                  key={m.type}
                  variant={selectedMaterial === m.type ? "default" : "outline"}
                  className={`cursor-pointer font-mono text-[10px] py-1.5 px-3 ${selectedMaterial === m.type ? "bg-primary text-primary-foreground" : "hover:border-primary"}`}
                  onClick={() => setSelectedMaterial(m.type)}
                >
                  {m.type.toUpperCase()}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl tracking-widest mb-6 border-b border-muted pb-2">DISTRICT</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              <div 
                className={`text-xs font-mono cursor-pointer hover:text-primary transition-colors ${selectedDistrict === null ? "text-primary" : "text-muted-foreground"}`}
                onClick={() => setSelectedDistrict(null)}
              >
                ALL DISTRICTS
              </div>
              {DISTRICTS.map((d) => (
                <div 
                  key={d}
                  className={`text-xs font-mono cursor-pointer hover:text-primary transition-colors ${selectedDistrict === d ? "text-primary" : "text-muted-foreground"}`}
                  onClick={() => setSelectedDistrict(d)}
                >
                  {d.toUpperCase()}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              SHOWING {filteredListings.length} RESULTS
            </span>
            {(selectedMaterial || selectedDistrict || search) && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-[10px] font-mono text-primary hover:bg-primary/10"
                onClick={() => {
                  setSelectedMaterial(null);
                  setSelectedDistrict(null);
                  setSearch("");
                }}
              >
                CLEAR ALL FILTERS <X size={12} className="ml-1" />
              </Button>
            )}
          </div>

          {filteredListings.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center border border-dashed border-muted rounded-2xl">
              <Search size={48} className="mx-auto text-muted mb-4" />
              <h3 className="text-2xl font-display tracking-widest mb-2">NO RESULTS FOUND</h3>
              <p className="text-muted-foreground font-serif italic">Try adjusting your filters or search terms.</p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer (Simplified as a modal/sheet) */}
      <AnimatePresence>
        {showFilters && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md p-6 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-4xl font-display tracking-widest">FILTERS</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)}>
                <X size={32} />
              </Button>
            </div>

            <div className="space-y-12">
              <div>
                <h3 className="font-display text-xl tracking-widest mb-6">MATERIAL</h3>
                <div className="flex flex-wrap gap-3">
                  {MATERIALS.map((m) => (
                    <Badge 
                      key={m.type}
                      variant={selectedMaterial === m.type ? "default" : "outline"}
                      className="text-xs py-2 px-4"
                      onClick={() => {
                        setSelectedMaterial(m.type);
                        setShowFilters(false);
                      }}
                    >
                      {m.type.toUpperCase()}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl tracking-widest mb-6">DISTRICT</h3>
                <div className="grid grid-cols-2 gap-4">
                  {DISTRICTS.map((d) => (
                    <Button 
                      key={d}
                      variant={selectedDistrict === d ? "default" : "outline"}
                      className="justify-start font-mono text-[10px]"
                      onClick={() => {
                        setSelectedDistrict(d);
                        setShowFilters(false);
                      }}
                    >
                      {d.toUpperCase()}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
