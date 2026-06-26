import type { ComponentType, ReactNode, SVGProps } from "react";

export type Tone = "blue" | "green" | "amber" | "red";

export type PostCategory = "Activity" | "Help" | "Services" | "Events" | "Nearby" | "Update";
export type PostFilter = "All" | PostCategory;
export type BusinessFilter = "All" | "Cafe" | "Fitness" | "Shop" | "Clinic";
export type ServiceFilter = "All" | "Plumber" | "Cook" | "Tutor" | "Electrician";

export type UserSession = {
  email: string;
  name: string;
  initials: string;
  locality: string;
};

export type StoredAccount = UserSession & {
  password: string;
};

export type Post = {
  id: number;
  author: string;
  initials: string;
  time: string;
  category: PostCategory;
  tone: Tone;
  title: string;
  body: string;
};

export type NearbyBusiness = {
  name: string;
  type: Exclude<BusinessFilter, "All">;
  offer: string;
  place: string;
  distance: string;
  tone: Tone;
};

export type LocalGroup = {
  name: string;
  privacy: "Private" | "Public";
  members: number;
  detail: string;
  tone: Tone;
};

export type ServiceProvider = {
  name: string;
  type: Exclude<ServiceFilter, "All">;
  area: string;
  rating: string;
  locals: number;
};

export type Credentials = {
  email: string;
  password: string;
};

export type SignupDetails = Credentials & {
  name: string;
  locality: string;
};

export type CreatePostInput = {
  title: string;
  body: string;
  category: PostCategory;
  landmark: string;
};

export type AuthResult = { ok: true } | { ok: false; error: string };

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export type NavItem = {
  href: string;
  label: string;
  icon: IconComponent;
};

export type ChildrenProps = {
  children: ReactNode;
};
