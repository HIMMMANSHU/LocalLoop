import type {
  BusinessFilter,
  LocalGroup,
  NearbyBusiness,
  Post,
  PostFilter,
  ServiceFilter,
  ServiceProvider,
  StoredAccount
} from "@/types/localLoop";

export const demoAccount: StoredAccount = {
  email: "hello@localloop.in",
  password: "local123",
  name: "Harsh Sharma",
  initials: "HS",
  locality: "Bandra"
};

export const initialPosts: Post[] = [
  {
    id: 1,
    author: "Aman Shah",
    initials: "AS",
    time: "12 min ago · Carter Road",
    category: "Activity",
    tone: "blue",
    title: "Need a pickleball partner today",
    body: "Looking for one player, intermediate level. 6–7 PM at the Carter Road court."
  },
  {
    id: 2,
    author: "Riya Mehta",
    initials: "RM",
    time: "28 min ago · Bandra West",
    category: "Help",
    tone: "green",
    title: "Looking for a trusted home cook",
    body: "Need a full-time cook for a family of four. Local recommendations would be wonderful."
  },
  {
    id: 3,
    author: "Cafe Bloom",
    initials: "CB",
    time: "1 hr ago · Pali Hill",
    category: "Nearby",
    tone: "amber",
    title: "We just opened around the corner!",
    body: "Drop in this week for 20% off your first order. Coffee, breakfast and good neighborhood energy."
  },
  {
    id: 4,
    author: "Nikhil Rao",
    initials: "NR",
    time: "2 hr ago · Linking Road",
    category: "Update",
    tone: "red",
    title: "Road blocked near the market",
    body: "Utility work is causing a jam. Avoid Linking Road for the next 30 minutes if you can."
  },
  {
    id: 5,
    author: "Maya D'Souza",
    initials: "MD",
    time: "3 hr ago · Turner Road",
    category: "Events",
    tone: "green",
    title: "Sunday book swap at the park",
    body: "Bring a book, take a book. We’ll meet by the east gate from 9:30 AM onwards."
  },
  {
    id: 6,
    author: "Green Heights",
    initials: "GH",
    time: "4 hr ago · Bandra West",
    category: "Services",
    tone: "blue",
    title: "Great electrician recommendation",
    body: "Rakesh fixed our building wiring quickly and was very transparent about the cost."
  }
];

export const nearbyBusinesses: NearbyBusiness[] = [
  { name: "Cafe Bloom", type: "Cafe", offer: "20% off this week", place: "Pali Hill", distance: "0.4 km", tone: "amber" },
  { name: "FitZone Studio", type: "Fitness", offer: "Free trial session", place: "Linking Road", distance: "0.8 km", tone: "blue" },
  { name: "Moss & Marigold", type: "Shop", offer: "New summer collection", place: "Turner Road", distance: "1.1 km", tone: "green" },
  { name: "Paws & Care", type: "Clinic", offer: "Walk-ins available today", place: "Bandra West", distance: "1.4 km", tone: "blue" }
];

export const groups: LocalGroup[] = [
  { name: "Green Heights Society", privacy: "Private", members: 128, detail: "Updates and conversations for Green Heights residents.", tone: "amber" },
  { name: "Bandra Pickleball Club", privacy: "Public", members: 42, detail: "Games, courts, partners and local meetups.", tone: "green" },
  { name: "Pet Parents Bandra", privacy: "Public", members: 86, detail: "Advice, meetups and neighborhood pet support.", tone: "green" },
  { name: "Bandra Book Circle", privacy: "Public", members: 64, detail: "Monthly reads and relaxed Sunday discussions.", tone: "green" }
];

export const services: ServiceProvider[] = [
  { name: "Ramesh Plumbing", type: "Plumber", area: "Bandra West", rating: "4.9", locals: 24 },
  { name: "Anita's Kitchen", type: "Cook", area: "North Indian food", rating: "4.8", locals: 18 },
  { name: "Meena Tutorials", type: "Tutor", area: "Maths & Science", rating: "4.9", locals: 15 },
  { name: "Rakesh Electricals", type: "Electrician", area: "24-hour service", rating: "4.7", locals: 31 }
];

export const postFilters: PostFilter[] = ["All", "Activity", "Help", "Services", "Events", "Nearby", "Update"];
export const businessFilters: BusinessFilter[] = ["All", "Cafe", "Fitness", "Shop", "Clinic"];
export const serviceFilters: ServiceFilter[] = ["All", "Plumber", "Cook", "Tutor", "Electrician"];
