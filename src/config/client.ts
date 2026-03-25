export const client = {
  // Business Details
  name: "Matthew's Gardening Services",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Exeter.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "07720 644719",
  email: "",
  website: "",

  // Location
  address: "Exeter",
  city: "Exeter",
  county: "",
  postcode: "",
  basedIn: "Exeter",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "3",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "David Hargreaves", rating: 5, text: "Matt was prompt and very hard working, remaining cheerful throughout and clearly enjoying his work. His approach is very professional and whilst efficient in the work he undertook, he also took great care and pride in his workmanship. The …  ", date: "5 years ago" },
    { name: "Louise Vennells", rating: 5, text: "Matthew did a great job when I felt my garden was out of control. He sorted out some problems like a jasmine growing into a honeysuckle, and he treated the garden with respect. Previous gardeners have done a bit of a hacking job, but …  ", date: "5 years ago" },
    { name: "Kate W", rating: 5, text: "Excellent service. Matt has been very professional, friendly, always on time and he communicates promptly when arranging work. Various jobs (tree trimming, digging and lifting patio), all done well. Definitely recommend.  ", date: "5 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Matthew's Gardening Services | Landscaper in Exeter",
    description: "Professional landscaper in Exeter. 5.0-star rated on Google. Call for a free quote.",
  },
};
