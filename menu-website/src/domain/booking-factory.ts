import { emptyCompanyProfile } from "./company-profile";
import type { EventBooking, EventMenu, EventSummary, FoodItem, MenuSection, MenuSubSection } from "./booking";
import type { CompanyProfile } from "./company-profile";
import type { SavedCommonSection } from "./food-library";
import { createId, displayDate, nowIso } from "./shared";
import { defaultPdfStylePreferences } from "./templates";

export interface BookingDefaults {
  companyProfile?: CompanyProfile;
  standardCategories?: string[];
}

export const emptyEventSummary = (): EventSummary => ({
  eventName: "",
  dateRangeStart: "",
  dateRangeEnd: "",
  totalTiming: "",
  approximateMembers: "",
  venueName: "",
  venueAddress: "",
  venueCity: "",
  venueNotes: "",
  generalNotes: ""
});

export const createFoodItem = (name = ""): FoodItem => ({
  id: createId("item"),
  name,
  description: "",
  tags: [],
  source: "manual"
});

export const createMenuSection = (name = "Sweets", items: FoodItem[] = []): MenuSection => ({
  id: createId("section"),
  name,
  items,
  subSections: [],
  sectionNote: ""
});

export const createMenuSubSection = (name = "Sub Section", items: FoodItem[] = []): MenuSubSection => ({
  id: createId("subsection"),
  name,
  items,
  sectionNote: ""
});

export const createEventMenu = (mealName = "Breakfast"): EventMenu => ({
  id: createId("menu"),
  menuDate: "",
  menuTime: "",
  mealName,
  guestCount: "",
  serviceNote: "",
  sections: [createMenuSection("Sweets", [createFoodItem("")])],
  notes: ""
});

const createSampleSection = (name: string, items: string[]): MenuSection =>
  createMenuSection(
    name,
    items.map((item) => createFoodItem(item))
  );

const createSampleEventMenu = (mealName: string, guestCount: string, sections: MenuSection[], notes = ""): EventMenu => ({
  id: createId("menu"),
  menuDate: "2024-07-19",
  menuTime: "",
  mealName,
  guestCount,
  serviceNote: "",
  sections,
  notes
});

const sampleEventMenus = (): EventMenu[] => [
  createSampleEventMenu("Breakfast", "150 Members", [
    createSampleSection("Sweets", ["Saffron Jalebi", "Malai Sandesh", "Milk Rasgulla"]),
    createSampleSection("Savory", [
      "Upma with Pickle",
      "Indori Poha with Sev",
      "Khaman with Fried Chilli",
      "Aloo Bada",
      "Kadhi Kachori",
      "Khakhra with Butter",
      "Dal Pakwan",
      "Bread, Butter and Jam",
      "Idli with Sambhar and Coconut Chutney",
      "Masala Dosa",
      "Bhavnagari Gathiya",
      "Fresh Fruit - 3 Types"
    ]),
    createSampleSection("Beverages", ["Live Juice", "Saffron Milk", "Tea, Coffee and Cookies", "Bottled Water and Water Jars"])
  ]),
  createSampleEventMenu("Lunch", "150 Members", [
    createSampleSection("Menu", [
      "Badam Churma",
      "Plain Churma",
      "Rose Churma",
      "Saffron Shrikhand",
      "Mixed Dal",
      "Jaipuri Kadhi",
      "Jodhpuri Gatta",
      "Kadhai Paneer",
      "Tomato Mirchi",
      "Jagra Bati",
      "Mogar Bati",
      "Tawa Chapati",
      "Cucumber Chilli Pakodi",
      "Roasted Papad",
      "Green Chutney",
      "Masala Chaas",
      "Kachumber Salad",
      "Boondi Jaljeera Water"
    ]),
    createSampleSection("Other", ["Kulfi", "Bottled Water", "Water Jars"])
  ]),
  createSampleEventMenu("Lunch Menu 2", "150 Members", [
    createSampleSection("Sweets", ["Moong Badam Halwa", "Saffron Rasmalai", "Kaju Biscuit"]),
    createSampleSection("Vegetables", ["Kadhai Paneer", "Mixed Vegetable", "Dal Bhagat Tarachand", "Live Green Vegetables"]),
    createSampleSection("Savory", ["Corn Pakodi", "Jeera Rice", "Roasted Papad / Masala Khichiya", "Veg Raita / Boondi Raita", "Green and Navratan Chutney"]),
    createSampleSection("Indian Bread", ["Tawa Chapati", "Live Puri"]),
    createSampleSection("Other", ["Bombay Kulfi", "Bottled Water", "Water Jars"])
  ]),
  createSampleEventMenu("Engagement", "150 Members", [
    createSampleSection("Menu", [
      "Dry Fruits - Cashew, Chocolate Cashew, Almond, Raisin and Pistachio",
      "Starters - Paneer 65, Spring Roll and Mini Pizza",
      "Oreo Shake",
      "Ice Cream - American Nuts",
      "Bottled Water"
    ])
  ]),
  createSampleEventMenu(
    "Dinner",
    "500 Members",
    [
      createSampleSection("Salad", ["Green Salad", "Sprout Salad", "Penne Pasta Salad", "Pickle - 2 Types"]),
      createSampleSection("Welcome Drinks", [
        "Live Juice - Fruit Punch Juice, Jamun Shots",
        "Shakes - Paan Shake, Cold Coffee",
        "Mocktails - Blue Lychee Angel, Coconut Orange, Classic Mint, Lemon Mojito"
      ]),
      createSampleSection("Sweets", [
        "Dry Fruit Panchratna Halwa / Kaju Akhrot Halwa",
        "Ghevar with Rabdi and Dry Fruit Saffron",
        "Coconut Delight",
        "Kaju Anjeer Cutlet / Mini Badam Katli / Mango Cream",
        "Rasranjan Bengali Sweet"
      ]),
      createSampleSection("Savory", [
        "Khasta Hing Kachori",
        "Jodhpuri Mirchi Bada",
        "Rajbhog Dahi Bada",
        "Veg Pulao",
        "Kabuli Pulao",
        "Papad Katran",
        "Masala Khichiya",
        "Navratan Chutney",
        "Green Chutney"
      ]),
      createSampleSection("Vegetables", ["Paneer Tikka Masala", "Golden Kaju Curry / Malai Kofta", "Veg Jaipuri", "Dal Fry - Jain + Onion", "Live - Sev Tomato and Bhindi"]),
      createSampleSection("Indian Bread", ["Tawa Chapati", "Tandoori Roti", "Lachha Paratha", "Butter Naan"]),
      createSampleSection("Stalls", ["Thin Crust Pizza", "Red and White Pasta", "Butter Pav Bhaji", "Chole and Kulche", "Bombay Dosa - Jini Dosa and Dilkhush Dosa", "Pani Puri - 3 Flavours"]),
      createSampleSection("Cold Counter", ["Baraf Gola and Rabdi Gola / Rabdi Falooda", "Ice Cream - Dewli Patta Ice Cream", "Bottled Water and Water Jars"])
    ],
    "Tea, coffee and cookies counter will remain available from morning to 5 PM. Cold coffee counter will remain available from 1 PM to 6 PM."
  )
];

export const bookingTitle = (summary: EventSummary): string => {
  const name = summary.eventName.trim() || "Untitled Event";
  return summary.dateRangeStart ? `${name} - ${displayDate(summary.dateRangeStart)}` : name;
};

export const createBooking = (defaults: BookingDefaults = {}): EventBooking => {
  const createdAt = nowIso();
  const summary: EventSummary = {
    ...emptyEventSummary(),
    eventName: "Shree Caterers Event Menu",
    dateRangeStart: "2024-07-19",
    approximateMembers: "150 Members",
    venueName: "Venue / Location"
  };
  return {
    id: createId("booking"),
    title: bookingTitle(summary),
    companyProfile: { ...(defaults.companyProfile ?? emptyCompanyProfile()), companyName: defaults.companyProfile?.companyName || "Shree Caterers" },
    eventSummary: summary,
    eventMenus: sampleEventMenus(),
    templateStyle: "classic",
    watermarkOption: "none",
    pdfStyle: { ...defaultPdfStylePreferences },
    watermarkImage: "",
    status: "draft",
    createdAt,
    updatedAt: createdAt
  };
};

export const touchBooking = (booking: EventBooking): EventBooking => ({
  ...booking,
  title: bookingTitle(booking.eventSummary),
  updatedAt: nowIso()
});

export const saveBookingState = (booking: EventBooking): EventBooking => ({
  ...touchBooking(booking),
  status: "saved"
});

export const markDownloaded = (booking: EventBooking): EventBooking => ({
  ...saveBookingState(booking),
  lastDownloadedAt: nowIso()
});

export const duplicateBooking = (booking: EventBooking): EventBooking => {
  const createdAt = nowIso();
  return {
    ...structuredClone(booking),
    id: createId("booking"),
    title: `${booking.title || "Booking"} Copy`,
    status: "draft",
    createdAt,
    updatedAt: createdAt,
    lastDownloadedAt: undefined
  };
};

export const sectionFromSavedCommonSection = (section: SavedCommonSection): MenuSection => ({
  id: createId("section"),
  name: section.name,
  sectionNote: "",
  subSections: [],
  items: section.items.map((dish) => ({
    id: createId("item"),
    name: dish.name,
    description: dish.description,
    tags: dish.tags ?? [],
    source: "saved-section"
  }))
});
