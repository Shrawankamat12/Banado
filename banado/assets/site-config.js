/* =========================================================
   BANADO — CENTRAL SITE CONFIGURATION
   Edit this file only. Every page reads from here, so a
   value you add here appears everywhere automatically.
   Leave a field empty ("") to keep it hidden on the site.
   ========================================================= */
const siteConfig = {
  companyName: "BANADO",
  tagline: "We build digital experiences that help businesses grow.",

  email: "bandogitial@gmail.com",

  // Primary number — used for the enquiry form and the floating WhatsApp button.
  whatsapp: "917366960956",
  // Secondary number — shown alongside the primary for Call / WhatsApp.
  whatsappSecondary: "919464697494",

  social: {
    instagram: "",
    linkedin: "",
    youtube: "",
    github: ""
  },

  founder: {
    name: "Anmol",
    role: "Founder & CEO",
    photo: "assets/founder-anmol.jpg",
    bio: "Building BANADO with a vision to create modern digital solutions that help businesses turn ideas into real digital experiences.",
    skills: ["Technology", "Business", "Product Strategy", "Web Development"],
    linkedin: "",
    github: "",
    instagram: ""
  },

  coFounder: {
    name: "Shrawan",
    role: "Co-Founder & Creative Director",
    photo: "assets/cofounder-shrawan.jpg",
    bio: "Helping BANADO build meaningful digital products and creative experiences through technology, design and innovation.",
    skills: ["Technology", "Design", "Creative", "Growth"],
    linkedin: "",
    github: "",
    instagram: ""
  },

  // The four core services BANADO offers — everything on the site
  // (services section, pricing, enquiry dropdown, footer) reads from here.
  services: [
    {
      id: "web-development",
      number: "01",
      name: "Web Development",
      shortName: "Web Dev",
      tagline: "Websites and web apps built to grow with your business.",
      price: 9999,
      features: [
        "Business Websites",
        "E-Commerce Websites",
        "Custom Web Applications",
        "Landing Pages",
        "Responsive Websites",
        "API Integration"
      ]
    },
    {
      id: "mobile-app-development",
      number: "02",
      name: "Mobile App Development",
      shortName: "Mobile Apps",
      tagline: "Android, iOS and cross-platform apps built around real workflows.",
      price: 29999,
      features: [
        "Android Apps",
        "iOS Apps",
        "Cross-Platform Apps",
        "Business Apps",
        "Custom Mobile Solutions",
        "API Integration"
      ]
    },
    {
      id: "qr-digital-menu",
      number: "03",
      name: "QR Digital Menu",
      shortName: "QR Menu",
      tagline: "One scan for your entire menu or catalogue.",
      price: 2999,
      features: [
        "Restaurant QR Menu",
        "Café QR Menu",
        "Digital Catalogue",
        "Product / Menu Management",
        "Mobile-Friendly Menu",
        "Easy QR Access"
      ]
    },
    {
      id: "video-editing",
      number: "04",
      name: "Video Editing",
      shortName: "Video Editing",
      tagline: "Reels, promos and business videos, cut for how people watch.",
      price: 1499,
      features: [
        "Reels & Shorts",
        "Promotional Videos",
        "Business Videos",
        "Social Media Content",
        "Product Videos",
        "Basic Motion Graphics"
      ]
    }
  ],

  // Add real projects here as they launch. Leave liveUrl / githubUrl
  // empty to hide that button. Set isConcept:true for non-client work —
  // it will be labelled "BANADO CONCEPT" and never shown as a real client.
  projects: []
};
