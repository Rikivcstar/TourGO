import { useState, useEffect } from "react";

export type Destination = {
  id: string;
  imageUrl: string;
  location: string;
  rating: number;
  duration: string;
  price: number;
  size: "large" | "medium" | "small";
};

// Mock data simulating an API response
export const MOCK_DESTINATIONS: Destination[] = [
  {
    id: "1",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800", // Bali
    location: "Indonesia, Bali",
    rating: 4.9,
    duration: "5 Hari",
    price: 12500000,
    size: "large", // We will map this to col-span-2
  },
  {
    id: "2",
    imageUrl: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&q=80&w=400", // Morocco
    location: "Morocco",
    rating: 4.8,
    duration: "4 Hari",
    price: 8500000,
    size: "medium", // We will map this to col-span-1
  },
  {
    id: "3",
    imageUrl: "https://i.pinimg.com/1200x/e1/6e/01/e16e016398128669e1a77f3deea16dd1.jpg", // Canada
    location: "Canada",
    rating: 4.9,
    duration: "7 Hari",
    price: 15400000,
    size: "medium", // We will map this to col-span-1
  },
  {
    id: "4",
    imageUrl: "https://i.pinimg.com/736x/7d/e7/ec/7de7ec11ab843735b9b52c6bc9302b67.jpg", // Norway
    location: "Norway",
    rating: 4.7,
    duration: "3 Hari",
    price: 4500000,
    size: "small", // We will map this to col-span-1
  },
  {
    id: "5",
    imageUrl: "https://i.pinimg.com/1200x/b2/7f/d4/b27fd415e51eee69010912c3c18481ac.jpg", // Mexico / Moab
    location: "Mexico",
    rating: 4.8,
    duration: "4 Hari",
    price: 7000000,
    size: "small", // We will map this to col-span-1
  },
  {
    id: "6",
    imageUrl: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=800", // Australia
    location: "Australia",
    rating: 4.8,
    duration: "4 Hari",
    price: 7500000,
    size: "large", // We will map this to col-span-2
  },
];

export const useDestinations = () => {
  const [data, setData] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  // Simulate API fetch delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setData(MOCK_DESTINATIONS);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return { data, loading };
};
