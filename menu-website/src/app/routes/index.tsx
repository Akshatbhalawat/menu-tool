export type RouteName = "dashboard" | "builder" | "settings";

export interface AppStores {
  bookings: import("@/persistence/booking-store").BookingStore;
  defaults: import("@/persistence/defaults-store").DefaultsStore;
  library: import("@/persistence/food-library-store").FoodLibraryStore;
}
