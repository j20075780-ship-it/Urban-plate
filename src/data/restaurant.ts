export const RESTAURANT = {
  name: "THE URBAN PLATE",
  phone: "+256 700 000 000",
  whatsappNumber: "256700000000",
  whatsappMessage: "Hello The Urban Plate! I'd like to place an order.",
  email: "hello@theurbanplate.ug",
  address: "Plot 24, Kira Road, Kampala, Uganda",
  hours: [
    { days: "Monday – Thursday", time: "8:00 AM – 10:00 PM" },
    { days: "Friday – Saturday", time: "8:00 AM – 11:30 PM" },
    { days: "Sunday", time: "10:00 AM – 9:00 PM" },
  ],
};

export function whatsappLink(text: string = RESTAURANT.whatsappMessage): string {
  return `https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export const MENU: MenuCategory[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    items: [
      {
        id: "urban-full-breakfast",
        name: "The Urban Full Breakfast",
        description:
          "Free-range eggs any style, grilled sausage, baked beans, roasted tomatoes, buttered toast and a cup of our house coffee.",
        price: 18000,
        image:
          "https://images.pexels.com/photos/5840085/pexels-photo-5840085.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        tag: "Most loved",
      },
      {
        id: "rolelx-deluxe",
        name: "Rolex Deluxe",
        description:
          "Kampala's favourite street classic, upgraded — fluffy chapati wrapped around seasoned eggs, melted cheese, peppers and onions.",
        price: 8000,
        image:
          "https://images.pexels.com/photos/1448722/pexels-photo-1448722.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        id: "garden-omelette",
        name: "Garden Omelette",
        description:
          "A three-egg omelette folded with farm-fresh peppers, onions, mushrooms and cheese, served with golden toast.",
        price: 12000,
        image:
          "https://images.pexels.com/photos/13020203/pexels-photo-13020203.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        id: "morning-spread",
        name: "The Morning Spread",
        description:
          "A sharing board of eggs, bacon, sausage, cheese, fresh fruit and rustic toast — perfect for slow weekends together.",
        price: 24000,
        image:
          "https://images.pexels.com/photos/15200485/pexels-photo-15200485.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
    ],
  },
  {
    id: "mains",
    label: "Main Dishes",
    items: [
      {
        id: "nyama-choma",
        name: "Nyama Choma Platter",
        description:
          "Charcoal-grilled goat and beef, marinated overnight in East African spices, served with kachumbari and fried plantain.",
        price: 28000,
        image:
          "https://images.pexels.com/photos/37667720/pexels-photo-37667720.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        tag: "House specialty",
      },
      {
        id: "herb-steak",
        name: "Herb-Butter Steak",
        description:
          "A tender cut seared to your liking, finished with rosemary butter and served with roasted potatoes and greens.",
        price: 38000,
        image:
          "https://images.pexels.com/photos/18015000/pexels-photo-18015000.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        id: "grill-combo",
        name: "The Grill Combo",
        description:
          "A generous mix of grilled meats with crisp fries and a fresh garden salad — made for sharing with good company.",
        price: 32000,
        image:
          "https://images.pexels.com/photos/37575747/pexels-photo-37575747.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        id: "steak-frites",
        name: "Steak & Peppercorn Frites",
        description:
          "Juicy grilled steak topped with caramelised peppers, served over hot fries with our signature pepper sauce.",
        price: 34000,
        image:
          "https://images.pexels.com/photos/27643017/pexels-photo-27643017.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
    ],
  },
  {
    id: "burgers",
    label: "Burgers & Fast Food",
    items: [
      {
        id: "urban-classic",
        name: "The Urban Classic",
        description:
          "Flame-grilled beef patty, aged cheddar, crisp lettuce, tomato and our secret Urban sauce in a toasted brioche bun.",
        price: 16000,
        image:
          "https://images.pexels.com/photos/40690540/pexels-photo-40690540.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        tag: "Best seller",
      },
      {
        id: "double-smash",
        name: "Double Smash Burger",
        description:
          "Two seared beef patties, double cheese, pickles and smoky mayo — served with a heap of skin-on fries.",
        price: 22000,
        image:
          "https://images.pexels.com/photos/29481861/pexels-photo-29481861.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        id: "trio-platter",
        name: "The Trio Platter",
        description:
          "Three sliders with different toppings and a shared basket of fries — the perfect order for the table.",
        price: 26000,
        image:
          "https://images.pexels.com/photos/36750270/pexels-photo-36750270.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        id: "gourmet-fries",
        name: "Loaded Gourmet Fries",
        description:
          "Crispy golden fries buried under melted cheese, grilled onions and a drizzle of our house burger sauce.",
        price: 9000,
        image:
          "https://images.pexels.com/photos/7786563/pexels-photo-7786563.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        id: "passion-juice",
        name: "Fresh Passion Juice",
        description:
          "Sweet passion fruit squeezed fresh every morning — nothing added, nothing from a bottle.",
        price: 6000,
        image:
          "https://images.pexels.com/photos/11009205/pexels-photo-11009205.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        id: "mango-smoothie",
        name: "Sunrise Mango Smoothie",
        description:
          "Ripe Ugandan mangoes blended thick and creamy with yoghurt and a touch of honey.",
        price: 7000,
        image:
          "https://images.pexels.com/photos/17612822/pexels-photo-17612822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        id: "lime-cooler",
        name: "Lime Mint Cooler",
        description:
          "Hand-pressed lime, crushed mint and sparkling water over ice — the perfect refresher on a Kampala afternoon.",
        price: 5000,
        image:
          "https://images.pexels.com/photos/17612833/pexels-photo-17612833.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        id: "fruit-carafe",
        name: "Garden Fruit Carafe",
        description:
          "A sharing carafe of freshly blended seasonal fruit — pineapple, watermelon, mango or whatever the market brings.",
        price: 12000,
        image:
          "https://images.pexels.com/photos/4955264/pexels-photo-4955264.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      {
        id: "molten-cake",
        name: "Molten Chocolate Cake",
        description:
          "Warm dark-chocolate cake with a gooey centre, fresh strawberries and a scoop of vanilla ice cream.",
        price: 12000,
        image:
          "https://images.pexels.com/photos/12927134/pexels-photo-12927134.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        tag: "Chef's pick",
      },
      {
        id: "brownie",
        name: "Signature Brownie",
        description:
          "Rich, fudgy brownie served slightly warm with a dusting of cocoa and a drizzle of chocolate sauce.",
        price: 10000,
        image:
          "https://images.pexels.com/photos/15580728/pexels-photo-15580728.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        id: "berry-slice",
        name: "Berry Choco Slice",
        description:
          "Layers of chocolate sponge and berry cream, crowned with dark chocolate rounds and fresh berries.",
        price: 11000,
        image:
          "https://images.pexels.com/photos/10249461/pexels-photo-10249461.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        id: "blackforest",
        name: "Blackforest Treat",
        description:
          "Decadent dark chocolate cake finished with ripe blackberries and red currants from the highlands.",
        price: 11000,
        image:
          "https://images.pexels.com/photos/4329844/pexels-photo-4329844.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
    ],
  },
];

export type GalleryPhoto = {
  src: string;
  alt: string;
  category: "Meals" | "Interior" | "Drinks" | "Moments";
};

export const GALLERY: GalleryPhoto[] = [
  {
    src: "https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Gourmet meal elegantly plated with vegetables and sauce",
    category: "Meals",
  },
  {
    src: "https://images.pexels.com/photos/10135116/pexels-photo-10135116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Cozy restaurant interior with elegant decor and warm lighting",
    category: "Interior",
  },
  {
    src: "https://images.pexels.com/photos/8181545/pexels-photo-8181545.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Fresh fruit juices in mason jars with colourful straws",
    category: "Drinks",
  },
  {
    src: "https://images.pexels.com/photos/9961871/pexels-photo-9961871.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Friends laughing and eating together at the restaurant",
    category: "Moments",
  },
  {
    src: "https://images.pexels.com/photos/6327536/pexels-photo-6327536.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Beautifully presented dish in a cozy, warmly lit dining room",
    category: "Meals",
  },
  {
    src: "https://images.pexels.com/photos/28575445/pexels-photo-28575445.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Warm inviting seating with elegant leather chairs and table settings",
    category: "Interior",
  },
  {
    src: "https://images.pexels.com/photos/8215110/pexels-photo-8215110.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Vibrant display of assorted fruit juices with fresh fruit",
    category: "Drinks",
  },
  {
    src: "https://images.pexels.com/photos/4350103/pexels-photo-4350103.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Guests tasting a new dish while a server presents it",
    category: "Moments",
  },
  {
    src: "https://images.pexels.com/photos/7627408/pexels-photo-7627408.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Various appetizing dishes served on white plates on a wooden table",
    category: "Meals",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Nakato",
    role: "Regular guest",
    quote:
      "The Urban Plate has become our family's Friday tradition. The nyama choma is the best in Kampala, and the staff always remember exactly how we like our table set.",
    rating: 5,
  },
  {
    name: "James Okello",
    role: "Lunch guest",
    quote:
      "I bring clients here for business lunches and it never disappoints. Fast service, beautiful space, and the herb-butter steak is worth every shilling.",
    rating: 5,
  },
  {
    name: "Amina Wanjiru",
    role: "Weekend bruncher",
    quote:
      "Ordered the full breakfast with fresh passion juice and sat on the terrace for hours. Warm, unhurried, and genuinely delicious — this place gets it right.",
    rating: 5,
  },
];

export function formatUGX(amount: number): string {
  return `UGX ${amount.toLocaleString("en-UG")}`;
}
