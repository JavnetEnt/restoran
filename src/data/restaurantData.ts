export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: "breakfast" | "lunch" | "dinner";
  image: string;
}

export interface Chef {
  id: string;
  name: string;
  designation: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  profession: string;
  quote: string;
  avatar: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m1",
    name: "Truffle Brioche & Poached Egg",
    price: 38,
    description: "Artisanal toasted brioche, black truffle hollandaise, and gold leaf garnish.",
    category: "breakfast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414342d8?w=200&q=80",
  },
  {
    id: "m2",
    name: "Bordeaux Berry French Toast",
    price: 32,
    description: "Red wine macerated berries, vanilla bean mascarpone, aged maple reduction.",
    category: "breakfast",
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=200&q=80",
  },
  {
    id: "m3",
    name: "Smoked Salmon & Caviar Croissant",
    price: 45,
    description: "Flaky butter croissant, Norwegian smoked salmon, dill crème fraîche.",
    category: "breakfast",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80",
  },
  {
    id: "m4",
    name: "Saffron Shakshuka Royale",
    price: 29,
    description: "Heirloom tomato reduction infused with saffron, farm eggs, whipped feta.",
    category: "breakfast",
    image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?w=200&q=80",
  },
  {
    id: "m5",
    name: "Cabernet Braised Short Rib",
    price: 68,
    description: "Slow-braised 12-hour beef short rib in Napa Cabernet reduction, parsnip purée.",
    category: "lunch",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&q=80",
  },
  {
    id: "m6",
    name: "Pan-Seared Sea Scallops",
    price: 56,
    description: "Hokkaido scallops, champagne beurre blanc, crispy pancetta, microgreens.",
    category: "lunch",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=200&q=80",
  },
  {
    id: "m7",
    name: "Wild Mushroom Risotto",
    price: 44,
    description: "Acquerello carnaroli rice, porcini, shaved Parmigiano-Reggiano, truffle oil.",
    category: "lunch",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=200&q=80",
  },
  {
    id: "m8",
    name: "Herb-Crusted Rack of Lamb",
    price: 74,
    description: "Pistachio and rosemary crust, Pinot Noir demi-glace, roasted baby carrots.",
    category: "lunch",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=200&q=80",
  },
  {
    id: "m9",
    name: "A5 Wagyu Striploin",
    price: 135,
    description: "Miyazaki A5 Wagyu, bone marrow jus, black garlic confit, gold flake salt.",
    category: "dinner",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=200&q=80",
  },
  {
    id: "m10",
    name: "Butter-Poached Maine Lobster",
    price: 98,
    description: "Whole tail poached in saffron butter, lobster bisque reduction, asparagus.",
    category: "dinner",
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=200&q=80",
  },
  {
    id: "m11",
    name: "Duck Confit & Cherry Reduction",
    price: 64,
    description: "Crispy skin Moulard duck leg, dark morello cherry & Merlot glaze.",
    category: "dinner",
    image: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?w=200&q=80",
  },
  {
    id: "m12",
    name: "Chilean Sea Bass",
    price: 82,
    description: "Miso-glazed sea bass, charred leeks, dashi velvet broth, sesame crisp.",
    category: "dinner",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200&q=80",
  },
];

export const CHEFS: Chef[] = [
  {
    id: "c1",
    name: "Chef Laurent Moreau",
    designation: "Executive Head Chef",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=500&q=80",
  },
  {
    id: "c2",
    name: "Chef Alessandro Rossi",
    designation: "Master Sommelier & Grill",
    image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=500&q=80",
  },
  {
    id: "c3",
    name: "Chef Marcus Vance",
    designation: "Sous Chef de Cuisine",
    image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=500&q=80",
  },
  {
    id: "c4",
    name: "Chef Elena Rostova",
    designation: "Executive Pastry Chef",
    image: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=500&q=80",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Victoria Sterling",
    profession: "Wine Critic & Sommelier",
    quote: "The pairing of the Cabernet Braised Short Rib with their private reserve cellar was unforgettable. The ambiance feels pure gold.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
  },
  {
    id: "t2",
    name: "Julian Mercer",
    profession: "Architectural Digest Editor",
    quote: "Every detail—from the velvet wine tones to the impeccable table service—makes Restoran the premier fine dining destination in the city.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
  },
  {
    id: "t3",
    name: "Amara Okafor",
    profession: "Luxury Travel Curator",
    quote: "Chef Laurent's tasting menu is theatrical yet deeply comforting. Book the corner booth and let the sommelier guide your evening.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80",
  },
];