export type DemoBooking = {
  id: string;
  listingId: string;
  listingName: string;
  startDate: string;
  endDate: string;
  days: number;
  totalTk: number;
  status: "Request sent";
  createdAt: string;
};

export type DemoOwnerListing = {
  id: string;
  name: string;
  category: string;
  area: string;
  dailyRentTk: number;
  createdAt: string;
};

const keys = {
  favorites: "p2p-demo-favorites",
  bookings: "p2p-demo-bookings",
  listings: "p2p-demo-listings"
} as const;

function readArray<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? (value as T[]) : [];
  } catch (error) {
    if (error instanceof SyntaxError) {
      window.localStorage.removeItem(key);
      return [];
    }
    throw error;
  }
}

function writeArray<T>(key: string, value: T[]) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function readFavorites() {
  return readArray<string>(keys.favorites);
}

export function toggleFavorite(id: string) {
  const favorites = readFavorites();
  const updated = favorites.includes(id)
    ? favorites.filter((favorite) => favorite !== id)
    : [...favorites, id];
  writeArray(keys.favorites, updated);
  return updated;
}

export function readBookings() {
  return readArray<DemoBooking>(keys.bookings);
}

export function saveBooking(booking: DemoBooking) {
  writeArray(keys.bookings, [booking, ...readBookings()]);
}

export function readOwnerListings() {
  return readArray<DemoOwnerListing>(keys.listings);
}

export function saveOwnerListing(listing: DemoOwnerListing) {
  writeArray(keys.listings, [listing, ...readOwnerListings()]);
}
