import React, { createContext, useContext, useState, useEffect } from "react";
import { Listing, User } from "@/types";
import { MOCK_LISTINGS } from "@/constants";
import { v4 as uuidv4 } from "uuid";

interface ScrapContextType {
  listings: Listing[];
  user: User | null;
  savedListings: string[];
  addListing: (listing: Omit<Listing, "id" | "postedAt" | "status" | "sellerRating">) => void;
  toggleSaveListing: (id: string) => void;
  login: (name: string, district: string, phone: string) => void;
  logout: () => void;
  updateListingStatus: (id: string, status: Listing["status"]) => void;
}

const ScrapContext = createContext<ScrapContextType | undefined>(undefined);

export const ScrapProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [savedListings, setSavedListings] = useState<string[]>([]);

  useEffect(() => {
    const storedListings = localStorage.getItem("scrap_listings");
    const storedUser = localStorage.getItem("scrap_user");
    const storedSaved = localStorage.getItem("scrap_saved");

    if (storedListings) {
      setListings(JSON.parse(storedListings));
    } else {
      setListings(MOCK_LISTINGS);
      localStorage.setItem("scrap_listings", JSON.stringify(MOCK_LISTINGS));
    }

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    if (storedSaved) {
      setSavedListings(JSON.parse(storedSaved));
    }
  }, []);

  const addListing = (newListing: Omit<Listing, "id" | "postedAt" | "status" | "sellerRating">) => {
    const listing: Listing = {
      ...newListing,
      id: uuidv4(),
      postedAt: Date.now(),
      status: "active",
      sellerRating: 5.0,
    };
    const updated = [listing, ...listings];
    setListings(updated);
    localStorage.setItem("scrap_listings", JSON.stringify(updated));
  };

  const toggleSaveListing = (id: string) => {
    const updated = savedListings.includes(id)
      ? savedListings.filter((sid) => sid !== id)
      : [...savedListings, id];
    setSavedListings(updated);
    localStorage.setItem("scrap_saved", JSON.stringify(updated));
  };

  const login = (name: string, district: string, phone: string) => {
    const newUser = { name, district, phone, isAuthenticated: true };
    setUser(newUser);
    localStorage.setItem("scrap_user", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("scrap_user");
  };

  const updateListingStatus = (id: string, status: Listing["status"]) => {
    const updated = listings.map((l) => (l.id === id ? { ...l, status } : l));
    setListings(updated);
    localStorage.setItem("scrap_listings", JSON.stringify(updated));
  };

  return (
    <ScrapContext.Provider
      value={{
        listings,
        user,
        savedListings,
        addListing,
        toggleSaveListing,
        login,
        logout,
        updateListingStatus,
      }}
    >
      {children}
    </ScrapContext.Provider>
  );
};

export const useScrap = () => {
  const context = useContext(ScrapContext);
  if (context === undefined) {
    throw new Error("useScrap must be used within a ScrapProvider");
  }
  return context;
};
