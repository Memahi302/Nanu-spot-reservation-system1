import { create } from 'zustand';

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  tableType: 'table' | 'lounge';
  specialRequest?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'appetizers' | 'mains' | 'desserts' | 'drinks';
  image: string;
  available: boolean;
}

export interface TableAvailability {
  date: string;
  time: string;
  tablesAvailable: number;
  loungeSeatsAvailable: number;
}

export interface AdminUser {
  id: string;
  email: string;
  password: string;
}

interface StoreState {
  // Auth
  isAdminLoggedIn: boolean;
  adminUser: AdminUser | null;
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;

  // Reservations
  reservations: Reservation[];
  addReservation: (reservation: Omit<Reservation, 'id' | 'createdAt' | 'status'>) => void;
  updateReservation: (id: string, updates: Partial<Reservation>) => void;
  deleteReservation: (id: string) => void;
  getReservations: () => Reservation[];

  // Menu
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  getMenuByCategory: (category: MenuItem['category']) => MenuItem[];

  // Availability
  availability: TableAvailability[];
  updateAvailability: (date: string, time: string, tables: number, lounge: number) => void;
  getAvailability: (date: string, time: string) => TableAvailability | undefined;
}

// Demo admin credentials
const ADMIN_EMAIL = 'admin@nanusspot.com';
const ADMIN_PASSWORD = 'NanuSpot123!';

// Demo menu items
const DEMO_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Risotto',
    description: 'Creamy arborio rice with black truffles and parmesan',
    price: 28,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
    available: true,
  },
  {
    id: '2',
    name: 'Pan-Seared Scallops',
    description: 'Fresh scallops with lemon butter sauce and microgreens',
    price: 32,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd67fba?w=400',
    available: true,
  },
  {
    id: '3',
    name: 'Beef Wellington',
    description: 'Prime beef tenderloin wrapped in mushroom duxelles and pastry',
    price: 42,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
    available: true,
  },
  {
    id: '4',
    name: 'Foie Gras Terrine',
    description: 'Luxurious foie gras with pistachios and brioche',
    price: 24,
    category: 'appetizers',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
    available: true,
  },
  {
    id: '5',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center and vanilla ice cream',
    price: 14,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    available: true,
  },
  {
    id: '6',
    name: 'Champagne Cocktail',
    description: 'Premium champagne with elderflower and fresh berries',
    price: 18,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400',
    available: true,
  },
];

export const useStore = create<StoreState>((set, get) => ({
  // Auth
  isAdminLoggedIn: false,
  adminUser: null,
  loginAdmin: (email: string, password: string) => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      set({ isAdminLoggedIn: true, adminUser: { id: '1', email, password } });
      return true;
    }
    return false;
  },
  logoutAdmin: () => {
    set({ isAdminLoggedIn: false, adminUser: null });
  },

  // Reservations
  reservations: [],
  addReservation: (reservation) => {
    const newReservation: Reservation = {
      ...reservation,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ reservations: [...state.reservations, newReservation] }));
  },
  updateReservation: (id, updates) => {
    set((state) => ({
      reservations: state.reservations.map((r) => (r.id === id ? { ...r, ...updates } : r)),
    }));
  },
  deleteReservation: (id) => {
    set((state) => ({
      reservations: state.reservations.filter((r) => r.id !== id),
    }));
  },
  getReservations: () => get().reservations,

  // Menu
  menuItems: DEMO_MENU,
  addMenuItem: (item) => {
    const newItem: MenuItem = {
      ...item,
      id: Date.now().toString(),
    };
    set((state) => ({ menuItems: [...state.menuItems, newItem] }));
  },
  updateMenuItem: (id, updates) => {
    set((state) => ({
      menuItems: state.menuItems.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    }));
  },
  deleteMenuItem: (id) => {
    set((state) => ({
      menuItems: state.menuItems.filter((m) => m.id !== id),
    }));
  },
  getMenuByCategory: (category) => {
    return get().menuItems.filter((m) => m.category === category);
  },

  // Availability
  availability: [],
  updateAvailability: (date, time, tables, lounge) => {
    set((state) => {
      const existing = state.availability.find((a) => a.date === date && a.time === time);
      if (existing) {
        return {
          availability: state.availability.map((a) =>
            a.date === date && a.time === time
              ? { ...a, tablesAvailable: tables, loungeSeatsAvailable: lounge }
              : a
          ),
        };
      }
      return {
        availability: [
          ...state.availability,
          { date, time, tablesAvailable: tables, loungeSeatsAvailable: lounge },
        ],
      };
    });
  },
  getAvailability: (date, time) => {
    return get().availability.find((a) => a.date === date && a.time === time);
  },
}));
