export interface FounderInfo {
  id: string;
  index: string;
  name: string;
  role: string;
  initials: string;
  photoPath: string;
  photoWidth: number;
  photoHeight: number;
  photoPosition: string;
  photoScale: number;
}

export interface NavRouteItem {
  id: "services" | "about" | "process" | "restaurant-ai" | "blog" | "contact";
  label: string;
  to: string;
}

export interface WynxsolConfig {
  companyName: string;
  slogan: string;
  location: string;
  tagline: string;
  description: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  logoAssetPath: string;
  logoImagePath: string;
  contactEmail: string;
  web3formsAccessKey: string;
  sameAs: string[];
  founders: FounderInfo[];
  routes: NavRouteItem[];
}

/**
 * Single source of truth for navigation, WhatsApp CTA, brand logo assets,
 * email delivery, and leadership metadata.
 *
 * HOW TO CONFIGURE WHATSAPP:
 *   Set `whatsappNumber` below using digits only with country code
 *   (no '+' or spaces), e.g.:
 *     whatsappNumber: "923001234567"
 *
 * AUTOMATIC EMAIL DELIVERY (100% FREE):
 *   Uses Web3Forms (`https://api.web3forms.com/submit`) when `web3formsAccessKey`
 *   is configured, falling back to FormSubmit (`https://formsubmit.co/ajax/<contactEmail>`)
 *   if no Web3Forms key is provided.
 */
export const WYNXSOL_CONFIG: WynxsolConfig = {
  companyName: "WynxSol",
  slogan: "You envision it, we engineer it.",
  location: "Islamabad, Pakistan",
  tagline: "Intelligence, software and systems engineered to move businesses forward.",
  description:
    "WynxSol engineers custom AI systems, dynamic software and intelligent workflows that eliminate manual work and drive measurable growth.",

  whatsappNumber: "923356331253",
  whatsappDefaultMessage: "Hi WynxSol, I'd like to discuss a project.",

  // Official WynxSol geometric WS monogram logo assets
  logoAssetPath: "/assets/wynxsol-logo.svg",
  logoImagePath: "/assets/wynxsol-logo.jpg",

  contactEmail: "wynx.sol@gmail.com",
  web3formsAccessKey: "f13799e1-2724-423f-814c-fea860b1c4a3",
  sameAs: [
    "https://www.linkedin.com/company/wynx-sol/",
    "https://github.com/wynxsol",
  ],

  founders: [
    {
      id: "deepak-raj",
      index: "01",
      name: "Deepak Raj",
      role: "CEO & Founder",
      initials: "DR",
      photoPath: "/assets/founders/deepak-raj.jpg",
      photoWidth: 802,
      photoHeight: 1024,
      photoPosition: "50% 12%",
      photoScale: 1.24,
    },
    {
      id: "muhammad-measam-raza",
      index: "02",
      name: "Muhammad Measam Raza",
      role: "CTO & Co-Founder",
      initials: "MR",
      photoPath: "/assets/founders/muhammad-measam-raza.jpg",
      photoWidth: 799,
      photoHeight: 1024,
      photoPosition: "50% 18%",
      photoScale: 1.02,
    },
    {
      id: "abdul-mutlib-ali",
      index: "03",
      name: "Abdul Mutlib Ali",
      role: "Co-Founder",
      initials: "AM",
      photoPath: "/assets/founders/abdul-mutlib-ali.jpg",
      photoWidth: 764,
      photoHeight: 1024,
      photoPosition: "50% 14%",
      photoScale: 1.0,
    },
  ],

  routes: [
    { id: "services", label: "Services", to: "/services" },
    { id: "about", label: "About", to: "/about" },
    { id: "process", label: "Process", to: "/#scene-process" },
    { id: "restaurant-ai", label: "Restaurant Intelligence", to: "/restaurant-ai" },
    { id: "blog", label: "Blog", to: "/blog" },
    { id: "contact", label: "Contact", to: "/#contact" },
  ],
};
