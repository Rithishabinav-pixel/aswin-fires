import { P } from "@/lib/media";

// Careers page
export const careersPage = {
  seo: {
    title: "Careers in Fire Safety Engineering | Aswin Fire System",
    description:
      "Join Aswin Fire as a design engineer, site supervisor, technician or service engineer. Send us your CV and we will contact you when a suitable role opens.",
  },
  eyebrow: "Careers",
  h1: "Build a career in fire safety engineering",
  intro:
    "We are always looking for design engineers, site supervisors, technicians and service engineers who take safety seriously. Send us your CV and we will contact you when a suitable role opens.",
  heroImage: P("Site demo 1.jpg"),
  heroAlt: "Aswin engineers on site before a system demonstration",
  roles: [
    { icon: "Ruler", title: "Junior Accountant", description: "Manages day-to-day accounts, billing, GST filings and vendor payments." },
    { icon: "HardHat", title: "Site Engineer", description: "Supervises the installation, testing and commissioning of fire protection systems on site." },
    { icon: "Wrench", title: "Site Manager", description: "Leads project sites, manages teams, schedules and client coordination, and makes sure the work is done safely and on time." },
    { icon: "Gauge", title: "Service Engineer", description: "Handles AMC visits, preventive maintenance, breakdown calls and system testing at client sites." },
    { icon: "", title: "Executive Assistant", description: "Supports management with scheduling, correspondence, documentation and office coordination." },
    { icon: "", title: "Technician", description:"Installs, services and maintains fire hydrant, sprinkler, fire alarm and suppression systems." },
  ],
  formHeading: "Apply",
  submitLabel: "Apply",
};
