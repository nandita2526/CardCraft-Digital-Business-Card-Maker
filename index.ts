export type Industry = 
  | "Tech Startup"
  | "Law Firm"
  | "Healthcare"
  | "Creative Agency"
  | "Finance"
  | "Education"
  | "Real Estate"
  | "Consulting"
  | "Other";

export interface CardData {
  id: string;
  fullName: string;
  role: string;
  company: string;
  industry: Industry;
  email: string;
  phone: string;
  website: string;
  linkedin: string;
  twitter: string;
  bio: string;
  theme: string;
  createdAt: string;
}

export interface Theme {
  id: string;
  name: string;
  industry: Industry[];
  bg: string;
  card: string;
  accent: string;
  text: string;
  subtext: string;
  border: string;
  font: string;
  badge: string;
}
