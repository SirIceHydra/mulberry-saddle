export const site = {
  name: "Mulberry Saddle",
  tagline: "Where equestrian passion meets countryside living.",
  description:
    "A private equestrian estate in Knoppieslaagte, Centurion — full livery, floodlit arenas, established paddocks and a six-bedroom country homestead.",
  url: "https://mulberrysaddle.co.za",
  email: "mulberrysaddle@gmail.com",
  /** TODO: replace with the farm's real number before launch. */
  phone: "+27 00 000 0000",
  phoneHref: "tel:+270000000000",
  whatsapp: "+27 00 000 0000",
  address: {
    line1: "Knoppieslaagte",
    line2: "Centurion, Gauteng",
    country: "South Africa",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Knoppieslaagte+Centurion+South+Africa",
  facebook: "https://www.facebook.com/p/Mulberry-Saddle-61592799106295/",
  hours: [
    { days: "Monday – Friday", time: "06:00 – 18:00" },
    { days: "Saturday", time: "07:00 – 16:00" },
    { days: "Sunday & public holidays", time: "08:00 – 13:00" },
  ],
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; description: string }[];
};

export const navigation: NavItem[] = [
  {
    label: "The Estate",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about", description: "How Mulberry Saddle came to be." },
      { label: "Facilities", href: "/about#facilities", description: "Arenas, stabling, paddocks and turnout." },
      { label: "Gallery", href: "/gallery", description: "Photography from around the farm." },
    ],
  },
  {
    label: "Livery",
    href: "/livery",
    children: [
      { label: "Livery Packages", href: "/livery#packages", description: "Full, part and DIY care options." },
      { label: "Stabling & Turnout", href: "/livery#stabling", description: "Boxes, paddocks and daily routine." },
      { label: "Enquire", href: "/contact?subject=Livery%20%26%20stabling", description: "Request availability and pricing." },
    ],
  },
  {
    label: "Riding",
    href: "/riding",
    children: [
      { label: "Lessons & Coaching", href: "/riding#lessons", description: "Private, semi-private and group tuition." },
      { label: "Training & Schooling", href: "/riding#training", description: "Flatwork, poles and young-horse work." },
      { label: "Clinics", href: "/riding#clinics", description: "Visiting coaches and seasonal camps." },
    ],
  },
  {
    label: "Stay",
    href: "/homestead",
    children: [
      { label: "The Homestead", href: "/homestead", description: "Six-bedroom country house to rent." },
      { label: "The Grounds", href: "/homestead#grounds", description: "Pool, lapa, orchard and gardens." },
    ],
  },
  {
    label: "Events",
    href: "/events",
    children: [
      { label: "Venue Hire", href: "/events#venue", description: "Arena, lapa and lawns for private events." },
      { label: "Arena Hire", href: "/events#arena", description: "Schooling, shows and training days." },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const enquirySubjects = [
  "Livery & stabling",
  "Riding lessons",
  "Training & schooling",
  "Homestead rental",
  "Events & venue hire",
  "Something else",
] as const;
