import React, { useState } from "react";
import { useScrap } from "@/context/ScrapContext";
import { Link, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package, 
  Heart, 
  Settings, 
  LogOut, 
  Plus,
  ExternalLink,
  Trash2,
  CheckCircle2,
  Clock,
  TrendingUp,
  IndianRupee,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ListingCard } from "@/components/ListingCard";

export const Dashboard = () => {
  const { user, listings, savedListings, logout } = useScrap();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("saved");

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-6xl font-display mb-4">ACCESS DENIED</h1>
        <p className="font-serif italic text-muted-foreground mb-8">Please login to view your dashboard.</p>
        <Link to="/auth">
          <Button className="font-display tracking-widest bg-primary px-10 h-14 text-xl">LOGIN NOW</Button>
        </Link>
      </div>
    );
  }

  const mySavedListings = listings.filter((l) => savedListings.includes(l.id));

  const stats = [
    { label: "SAVED ITEMS", value: mySavedListings.length, icon: Heart },
    { label: "INQUIRIES", value: 0, icon: Users },
    { label: "RATING", value: "5.0", icon: TrendingUp },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen px-6 py-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-6xl md:text-8xl mb-2 uppercase tracking-tighter">DASHBOARD</h1>
          <p className="font-serif italic text-muted-foreground">Welcome back, <span className="text-primary">{user.name}</span>. Manage your saved scrap.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" onClick={handleLogout} className="font-display tracking-widest border-muted h-12 px-6">
            <LogOut size={20} className="mr-2" /> LOGOUT
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, i) => (
          <Card key={i} className="bg-surface border-muted p-6 flex flex-col items-center text-center group hover:border-primary transition-colors">
            <div className="w-12 h-12 rounded-xl bg-background border border-muted flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
              <stat.icon size={24} className="text-primary" />
            </div>
            <span className="text-3xl font-display tracking-wider">{stat.value}</span>
            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">{stat.label}</span>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="saved" className="space-y-8">
        <TabsList className="bg-surface border border-muted p-1 h-14">
          <TabsTrigger value="saved" className="font-display tracking-widest text-sm px-8 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            SAVED ITEMS
          </TabsTrigger>
          <TabsTrigger value="settings" className="font-display tracking-widest text-sm px-8 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            SETTINGS
          </TabsTrigger>
        </TabsList>

        <TabsContent value="saved">
          {mySavedListings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mySavedListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center border border-dashed border-muted rounded-2xl">
              <Heart size={48} className="mx-auto text-muted mb-4" />
              <h3 className="text-2xl font-display tracking-widest mb-2">NO SAVED ITEMS</h3>
              <p className="text-muted-foreground font-serif italic">Listings you heart will appear here.</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="settings">
          <Card className="bg-surface border-muted p-8 max-w-2xl mx-auto">
            <h3 className="font-display text-3xl tracking-widest mb-8">PROFILE SETTINGS</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">FULL NAME</label>
                <div className="p-4 bg-background border border-muted rounded-xl text-lg">{user.name}</div>
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">PHONE NUMBER</label>
                <div className="p-4 bg-background border border-muted rounded-xl text-lg">{user.phone}</div>
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">DEFAULT DISTRICT</label>
                <div className="p-4 bg-background border border-muted rounded-xl text-lg">{user.district}</div>
              </div>
              <Button className="w-full h-14 font-display text-xl tracking-widest bg-primary mt-8">
                UPDATE PROFILE
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
