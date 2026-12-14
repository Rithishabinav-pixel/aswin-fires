import { L, P } from "@/lib/media";
import { ctas } from "./navigation";

// Page 8 – Clients
export const clientsPage = {
  seo: {
    title: "Our Clients | Hospitals, IT, Industry & Hospitality | Aswin Fire",
    description:
      "Apollo Hospitals, CMC Vellore, Hyatt Regency, TCS, Oracle, Siemens and 60+ organisations trust Aswin Fire to protect their people and facilities.",
  },
  eyebrow: "Clients",
  h1: "Trusted by 960+ organisations across India",
  intro:
    "Hospitals, global technology companies, banks, manufacturers and hotels rely on Aswin to design, install and maintain their fire protection systems. Many have worked with us for years.",
  heroImage: P("Site demo 5.jpg"),
  heroAlt: "Engineers and client staff during a hydrant flow demonstration",
  trustLabel: "Trusted by leading hospitals, enterprises and industries",
  cta: {
    heading: "Join the organisations that trust Aswin.",
    text: "See what we have built, or tell us what you need protected.",
    buttons: [ctas.viewCaseStudies, ctas.getQuote],
  },
};

export const sectorTabs = [
  { key: "all", label: "All" },
  { key: "healthcare", label: "Healthcare" },
  { key: "it", label: "IT / ITES" },
  { key: "banking", label: "Banking & financial" },
  { key: "engineering", label: "Engineering & automotive" },
  { key: "hospitality", label: "Hospitality & media" },
  { key: "telecom", label: "Telecom" },
  { key: "others", label: "Others" },
];

// Sector table from the doc (bracketed "[others]" entries removed).
export const sectorTable = {
  columns: ["Sector", "Clients"],
  rows: [
    ["Healthcare", "Apollo Hospitals (multiple sites), CMC Vellore, Homi Bhabha Cancer Hospital (Varanasi)"],
    ["IT / ITES", "TCS, Oracle"],
    ["Banking & financial", "HDFC Cards, Bank of Baroda"],
    ["Engineering & automotive", "Siemens, TVS Motor, Brakes India"],
    ["Hospitality & media", "Hyatt Regency Chennai, Vijay TV"],
    ["Telecom", "Vodafone"],
  ],
};
// Full sector-by-sector client list, extracted from clients-details.docx. Each sector is one
// accordion item; services is null where the source document lists a client without a
// matching scope line (or vice versa).
export const clientSectors = [
  {
    "sector": "Residential",
    "clients": [
      {
        "name": "M/s. Bhoomi and Buildings Pvt Ltd, White Rose, Chennai",
        "services": "SITC of Fire Hydrant, Sprinkler"
      },
      {
        "name": "M/s. Baashyam Constructions Pvt Ltd, Chennai",
        "services": "SITC of Fire Alarm System, Fire Hydrant, Sprinkler & PAS"
      },
      {
        "name": "M/s. Rosemere Apartments, Chetpet, Chennai",
        "services": "Fire Hydrant System"
      },
      {
        "name": "M/s. Antony Associates, Chennai",
        "services": "SITC of Fire Alarm System"
      },
      {
        "name": "M/s. Sabari Constructions Technologies, Chennai",
        "services": "SITC of Fire Alarm System, Fire Hydrant, Sprinkler & PAS"
      },
      {
        "name": "M/s. Gem Grove, Chennai",
        "services": "SITC of Fire Alarm System, Fire Hydrant, Sprinkler PAS"
      },
      {
        "name": "M/s. Bhoomi and Buildings Pvt Ltd, Oyster, Chennai",
        "services": "SITC of Fire Hydrant, Fire Alarm, PA System"
      },
      {
        "name": "M/S Agni Estates & Foundations Pvt Ltd, Pelican Heights Building, Chennai",
        "services": null
      },
      {
        "name": "M/S. GATALA DEVELOPERS AND PROPERTIES PVT LTD -Gatala Metro Heights,Virugambakkam, Chennai",
        "services": "SITC of Firefighting, Fire Alarm, PA System"
      },
      {
        "name": null,
        "services": "SITC of Firefighting System"
      }
    ]
  },
  {
    "sector": "Mall",
    "clients": [
      {
        "name": "M/S. Anandaram Developers Pvt Ltd Chennai Matrix Mall",
        "services": "SITC of Fire Alarm & PA System"
      },
      {
        "name": "M/S. Express Infrastructure Pvt Ltd, EA Mall, Chennai",
        "services": "SITC of Fire Fighting System"
      }
    ]
  },
  {
    "sector": "Multiplex",
    "clients": [
      {
        "name": "M/S.MAYAJAAL",
        "services": "SITC OF Fire Alarm, Sprinkler"
      },
      {
        "name": "M/S. LBR Leisure and Hospitality Services Pvt Ltd., Chennai",
        "services": "SITC of Fire Hydrant, Sprinkler, Fire Alarm & PA System, FM 200 Gas Suppression System"
      }
    ]
  },
  {
    "sector": "Cement & Power",
    "clients": [
      {
        "name": "M/s. Zuari Cement Ltd Ennore",
        "services": "SITC of MVWSpray, HVWSpray Hydrant, Sprinkler"
      },
      {
        "name": "M/s. Madras Cements Ltd",
        "services": "SITC of Hydrant, Sprinkler"
      },
      {
        "name": "M/s. Ramco Cements Ltd",
        "services": "SITC of Sprinkler System"
      },
      {
        "name": "M/s. Ramco Industries Ltd",
        "services": "SITC of Sprinkler System"
      }
    ]
  },
  {
    "sector": "Hospitality",
    "clients": [
      {
        "name": "M/S LBR Leisure and Hospitality Services Pvt Ltd",
        "services": "SITC of Sprinkler Network, Fire Alarm, Hydrant System"
      },
      {
        "name": "M/s. Andhra Club, Chennai",
        "services": "SITC of Fire Hydrant, Sprinkler, Alarm, PA Kitchen Hood Suppression System"
      },
      {
        "name": "M/s. BKR Hotels & Resorts Ltd, Chennai",
        "services": "SITC of Fire Hydrant, Sprinkler, Alarm, PA Kitchen Hood Suppression System"
      },
      {
        "name": "M/s. Kensington Garden Hotels & Resorts Pvt Ltd, Camp Road",
        "services": "SITC of Fire Hydrant Fire Alarm"
      },
      {
        "name": "M/s. Park Plaza Sabari Inn Pvt Ltd, Coimbatore",
        "services": "SITC of Fire Hydrant, Sprinkler, Alarm, PA Kitchen Hood Suppression System"
      },
      {
        "name": "M/s. Sabari Nest Inn Pvt Ltd Chennai",
        "services": "SITC of Fire Alarm System"
      },
      {
        "name": "M/s. Sabari Nest Inn Pvt Ltd Coimbatore",
        "services": "SITC of Fire Alarm System"
      },
      {
        "name": "M/s. Sabari Inn Pvt Ltd, Kodaikanal",
        "services": "SITC of Fire Alarm System"
      },
      {
        "name": "M/s. KFC, Anna Nagar",
        "services": "SITC of Sprinkler Network"
      },
      {
        "name": "M/s. ICONS, Ampha Mall",
        "services": "SITC of Sprinkler Network"
      },
      {
        "name": "M/S. Sabari Hotels & Apartment Hotels",
        "services": "SITC of Hydrant, Alarm, Sprinkler"
      },
      {
        "name": "M/s. Quality Inn Sabari, T.Nagar, Chennai",
        "services": "SITC of Fire Hydrant, Sprinkler System"
      },
      {
        "name": "M/s. Quality Inn Aruna, Sterling Road, Nungabakkam, Chennai.",
        "services": "Installation, Testing and Commissioning of Fire Hydrant, Sprinkler System and Maintenance."
      },
      {
        "name": "M/s. Park Sherton Hotel & Towers TTK Road, Alwarpet, Chennai.",
        "services": "Installation, Testing and Commissioning of Automatic Sprinkler & Fire Hydrant"
      },
      {
        "name": "M/S. Regallis Hotel-Bangalore",
        "services": "SITC of Hydrant, Sprinkler, Alarm"
      },
      {
        "name": "M/s. Happy Hotel, Puducherry",
        "services": "SITC of Fire Hydrant System"
      },
      {
        "name": "M/S. Southern Star Hotels, Mysore",
        "services": "SITC of Hydrant, Sprinkler, Alarm"
      },
      {
        "name": "M/S. Pride Hotels Pvt Ltd PH Rd, Chennai",
        "services": "SITC of Fire Hydrant, Sprinkler, Alarm"
      },
      {
        "name": "M/s. Hotel RAMA, Lavelle Road B'lore",
        "services": "SITC of Sprinkler, Hydrant, Alarm"
      },
      {
        "name": "M/s. Harrison Hotel ASE Hotels P Ltd, Nungambakkam, Chennai",
        "services": "SITC of Fire Hydrant, Sprinkler System"
      },
      {
        "name": "M/s. Hyatt Regency, Anna Salai, Chennai",
        "services": "SITC of Water Curtain System, Fire Alarm System"
      },
      {
        "name": "M/S Rane Holding Limited Cathedral Road, Chennai",
        "services": "SITC of Fire Hydrant System"
      }
    ]
  },
  {
    "sector": "Healthcare",
    "clients": [
      {
        "name": "M/S, Homi Bhahba Cancer Hospital, (Under the auspicious of Tata Memorial Centre & Indian Railways), Varanasi",
        "services": "SITC of Fire Alarm, Fire Hydrant and Sprinkler System FM 200 Gas Suppression System"
      },
      {
        "name": "Tata Projects Limited, PWD Odisha Medical College, Bhawanipatna, Odisha",
        "services": "SITC of Fire Alarm & PA System, Fire Fighting and Sprinkler System"
      },
      {
        "name": "M/s. Apollo Speciality Hospitals Madurai.",
        "services": "SITC of Fire Alarm System and AMC of Fire Alarm System & Hydrant System"
      },
      {
        "name": "M/s. Apollo Fist Med Hospitals Madurai.",
        "services": "SITC of Fire Hydrant, and Sprinkler System"
      },
      {
        "name": "M/s. NTC Hospitals Madurai.",
        "services": "SITC of Fire Hydrant, and Fire Alarm System"
      },
      {
        "name": "M/s. CMC Hospital, Vellore",
        "services": "SITC of Fire alarm, Fire Hydrant and Sprinkler System"
      },
      {
        "name": "M/s. Apollo Hospitals Ltd, Greams Road, Chennai",
        "services": "SITC of FM200 & Fire Alarm"
      },
      {
        "name": "M/s. Karpagam Hospital & University, CBE",
        "services": "SITC of Fire Hydrant"
      },
      {
        "name": "M/s. Apollo Speciality Hospital Teynampet, Chennai.",
        "services": "SITC of Fire, Hydrant, Sprinkler"
      },
      {
        "name": "M/s. Vee Care Hospital",
        "services": "SITC of Hydrant & Fire Alarm System"
      },
      {
        "name": "M/s Sabari constructions Technologies ( M/s. ROYAL CARE HOSPITAL, Coimbatore )",
        "services": "SITC OF Fire Fighting System"
      }
    ]
  },
  {
    "sector": "Infrastructure",
    "clients": [
      {
        "name": "M/S. IVRCL PROJECTS Ltd",
        "services": "SITC of Fire Alarm Analogue Addressable"
      },
      {
        "name": "M/S.IVR Prime Urban Developer P Ltd",
        "services": "SITC of Fire Alarm Analogue Addressable System"
      },
      {
        "name": "M/S.TRUE VALUE HOMES –LUMBINI PARK",
        "services": "SITC of Sprinkler System"
      },
      {
        "name": "M/S.RAYALA TECHNO PARK",
        "services": "SITC of Fire Hydrant, Sprinkler System"
      },
      {
        "name": "M/S.MCM Chennai Infrastructure P Ltd",
        "services": "SITC of Fire Hydrant, Sprinkler System"
      },
      {
        "name": "M/s. Chettinad Construction, Coimbatore",
        "services": "SITC OF Fire Fighting System"
      }
    ]
  },
  {
    "sector": "Entertainment & Auditorium",
    "clients": [
      {
        "name": "M/s. Vijay TV",
        "services": "Fire Alarm System"
      },
      {
        "name": "M/s. Sir M V S Concert Hall (Auditorium) Unit of Madras Seva Sadan –Lady Andal School Harrington Road, Chennai",
        "services": "Fire Hydrant, Sprinkler, Alarm"
      },
      {
        "name": "M/S Wonderla Holidays Limited, Chennai",
        "services": "SITC OF Fire Fighting System"
      }
    ]
  },
  {
    "sector": "Education",
    "clients": [
      {
        "name": "M/S. Sri Kanyaka Parameswari Devasthanam & Charities, Sydenham Road, Chennai",
        "services": "SITC Downcommer System"
      },
      {
        "name": "M/S. American International School 100 Feet Velachery Road, Tharamani.",
        "services": "SITC of Fire Hydrant, Sprinkler Fire Alarm System & PA System"
      },
      {
        "name": "M/s. PSBB Millennium School Chennai",
        "services": "SITC of PA System, Fire Extinguishers"
      },
      {
        "name": "M/s. Karunya University",
        "services": "Fire Alarm System"
      },
      {
        "name": "M/S Arsha Vidhya Mandir School Chennai",
        "services": "SITC Downcommer System"
      },
      {
        "name": "M/S. Estancia IT Park Private Limited, Kanchipuram",
        "services": "SITC Fire Fighting System"
      },
      {
        "name": "M/s Coromandel Engineering Co ltd, Alagappa University ,Karaikudi",
        "services": "SITC Fire Fighting System"
      }
    ]
  },
  {
    "sector": "Chemical & Pharma",
    "clients": [
      {
        "name": "M/s. Asian Paints, Cuddalore",
        "services": "SITC of Fire Alarm System"
      },
      {
        "name": "M/s. Clariant Chemicals India Ltd,",
        "services": "SITC of Fire alarm, MVW Spray Cuddalore. System"
      },
      {
        "name": "M/S Pure Organic Industries, Alathur, Chennai",
        "services": "SITC of Firefighting and Fire Alarm System"
      },
      {
        "name": "M/s. BBRAUN MEDICAL (I) P Ltd, Mahindra World City, Chennai.",
        "services": "SITC of Fire Hydrant"
      },
      {
        "name": "M/s. Vinkem Labs P Ltd",
        "services": "SITC of Access Control, Fire Alarm System"
      },
      {
        "name": "M/s. Vignesh Enterprises, (Conductors of M/s. Orient Cosmetics Ltd. MM Nagar)",
        "services": "SITC of Automatic Sprinkler System and AMC"
      },
      {
        "name": "M/s. Orient Cosmetics Limited\nSubsidiary of M/s. Johnson & Johnson Ltd. MM Nagar",
        "services": "SITC of Automatic Sprinkler Systems & AMC"
      },
      {
        "name": "M/s. Godrej Sara Lee TTK Ltd",
        "services": "SITC of Fire, Hydrant, Sprinkler"
      },
      {
        "name": "M/s. SPIC Ltd-Pharmaceuticals Division Cuddalore",
        "services": "SITC of Fire Alarm System"
      },
      {
        "name": "M/s. Jasmine C E (P) Ltd, Coimbatore",
        "services": "SITC of HVWS, Hydrant, Falm"
      },
      {
        "name": "M/S. Torrent Gas Private limited, Hyderabad,Telangana",
        "services": "SITC MVWS SYSTEM"
      }
    ]
  },
  {
    "sector": "IT & ITES",
    "clients": [
      {
        "name": "M/S. TROIKA (VLEAD Digital Services Pvt Ltd",
        "services": "SITC of Fire Hydrant System Kotivakkam, Chennai"
      },
      {
        "name": "M/S. V Capital, Guindy, Chennai.",
        "services": "SITC of Fire Sprinkler, Fire Alarm Network & Extinguisher"
      },
      {
        "name": "M/s. Kumaran Systems Pvt Ltd SIPCOT, Siruseri Madras",
        "services": "SITC of Sprinkler Network, Fire Alarm, Hydrant System & AMC"
      },
      {
        "name": "M/S. Sunny Side Services Greams Road, Nungambakkam, Chennai",
        "services": "SITC of Hydrant, Sprinkler System, Fire Alarm system"
      },
      {
        "name": "M/s. Rural Innovation Network IIT Research Park, Madras",
        "services": "SITC of Sprinkler Network, Fire Alarm System"
      },
      {
        "name": "M/S. Adventity BPO Services Ltd, DLF CITY",
        "services": "SITC of Sprinkler System"
      },
      {
        "name": "M/s. Tata Consultancy Services Sholinganallur, Chennai.",
        "services": "SITC of FM200 System."
      },
      {
        "name": "M/S. Oracle, Temple Steps Anna Salai, Saidapet Chennai 15.",
        "services": "SITC of Sprinkler System."
      },
      {
        "name": "M/S. Rayala Techno Park",
        "services": "SITC of Fire hydrant, Sprinkler System"
      },
      {
        "name": "M/S.C .Dot Alcatel Research Centre",
        "services": "SITC of Sprinkler System"
      },
      {
        "name": "M/S.TE Software Services Ltd, MCM Tech Park",
        "services": "SITC of Sprinkler System"
      },
      {
        "name": "M/S. Unlimited Innovations India Ltd",
        "services": "SITC of Sprinkler System"
      },
      {
        "name": "M/S.MCM Chennai Infrastructure P Ltd",
        "services": "SITC of Fire Hydrant, Sprinkler System"
      },
      {
        "name": "M/s. Peoplesoft B'lore",
        "services": "SITC of Gas suppression System"
      },
      {
        "name": "M/S. Infiniti, B'lore",
        "services": "SITC of Sprinkler, Hydrant"
      },
      {
        "name": "M/S. Maersk",
        "services": "SITC of Hydrant, Alarm"
      },
      {
        "name": "M/s COVE HOLDINGS PRIVATE LIMITED, COVE IT PARK, Perungudi Chennai",
        "services": "SITC of Fire hydrant ,Sprinkler, Fire alarm and Extinguishers"
      }
    ]
  },
  {
    "sector": "Retail",
    "clients": [
      {
        "name": "M/s. Indus Coffee Pvt. Limited, Andhra Pradesh.",
        "services": "SITC of Fire hydrant Sprinkler, Fire alarm and Extinguishers"
      },
      {
        "name": "M/s. Indus Coffee Pvt. Limited Ware House, Andhra Pradesh.",
        "services": "SITC of Fire hydrant Sprinkler, Fire alarm and Extinguishers"
      },
      {
        "name": "M/s. Madura Coats Pvt ltd Madurai",
        "services": "SITC of Sprinkler system And AMC of Hydrant and Sprinkler system"
      },
      {
        "name": "M/s. Madura Coats Pvt ltd, Ambasamuthiram.",
        "services": "SITC of Sprinkler system And AMC of Hydrant and Sprinkler system"
      },
      {
        "name": "M/s. Veeras Collections",
        "services": "SITE of Sprinkler Network Old Washermenpet, Chennai"
      },
      {
        "name": "M/s. Asian Paints, Cuddalore",
        "services": "SITC of Fire Alarm system"
      },
      {
        "name": "M/s. Mecotronics Pvt Ltd for Reliance White Goods Format Store",
        "services": "SITC of Fire Hydrant, Automatic Sprinkler Systems"
      },
      {
        "name": "M/s. Orient Cosmetics Limited, Subsidiary of M/s. Johnson & Johnson Ltd. MM Nagar",
        "services": "SITC of Automatic Sprinkler Systems & AMC"
      },
      {
        "name": "M/s. KIWI Sara Lee TTK ltd",
        "services": "SITC of Fire Hydrant, Sprinkler"
      },
      {
        "name": "M/s. Parle Agro Private Limited",
        "services": "SITC of Fire Hydrant with Pump House (Frooti Beverages), Chennai"
      },
      {
        "name": "M/s Tube Investments of India Ltd. Sricity, Andhra Pradesh",
        "services": "SITC Fire Fighting, Sprinkler and Fire Alarm System"
      },
      {
        "name": "M/s. HATSUN AGRO PRODUCT LIMITED, Madurai",
        "services": "SITC Addressable Fire Alarm System"
      },
      {
        "name": "M/s. HATSUN AGRO PRODUCT LIMITED, salem",
        "services": "SITC fire Snipper system"
      },
      {
        "name": "M/s. Parle Agro Private Limited, Hyderabad",
        "services": "SITC fire suppression system"
      },
      {
        "name": "M/s. Parle Agro Private Limited, Bhopal",
        "services": "SITC fire suppression system"
      },
      {
        "name": "M/s Tube Investments of India Ltd. Sricity, Pune",
        "services": "SITC Fire Fighting, Sprinkler and Fire Alarm System"
      },
      {
        "name": "M/s Tube Investments of India Ltd. Sricity, Sanand , Ahmedabad",
        "services": "SITC Fire Fighting, Sprinkler and Fire Alarm System"
      },
      {
        "name": "M/S KCALTECH SYSTEM INDIA PRIVATE LIMITED, Tiruttani",
        "services": "SITC Fire Fighting, Sprinkler and Fire Alarm System"
      },
      {
        "name": "M/S DP COCOA PRIVATE LIMITED, Tata, Andhra Pradesh",
        "services": "SITC Fire Fighting, Sprinkler and Fire Alarm System"
      },
      {
        "name": "M/s TATA CHEMICALS LIMITED",
        "services": "SITC Fire Fighting System"
      }
    ]
  },
  {
    "sector": "Utilities",
    "clients": [
      {
        "name": "M/S. Nilpeter India Private Limited, Mahindra World City, Chennai",
        "services": "SITC of Fire Hydrant, Alarm System, Pump House & Sprinkler System"
      },
      {
        "name": "M/S. BLUSKIES Engineering Pvt Ltd, Papparambakkam Village PO, Thiruvallur",
        "services": "SITC of Hose Reel & Alarm System"
      },
      {
        "name": "M/S. Regency International Clothing P Ltd",
        "services": "SITC of Sprinkler System"
      },
      {
        "name": "M/S. Mentor Printing & Logistics P Ltd",
        "services": "SITC of Fire Hydrant, Alarm System"
      },
      {
        "name": "M/S. Star Boxes (I) Ltd",
        "services": "SITC of Fire Hydrant, Alarm System"
      },
      {
        "name": "M/S. Bachi Shoes P Ltd",
        "services": "SITC of Fire Alarm System"
      },
      {
        "name": "M/S. Midas Golden Distilleries",
        "services": "SITC of Fire Hydrant System"
      },
      {
        "name": "M/s. Mohan Breweries & Distilleries Ltd Site: Rayala Towers",
        "services": "SITC of Automatic Sprinkler Wetriser & Yard Hydrant System for High Rise."
      },
      {
        "name": "M/s. Prakash Towers, Audiappa Maistry Street Chennai-79.",
        "services": "SITC of Wet Riser System for High Rise Residential Building"
      },
      {
        "name": "M/s. Raj T.V. Poes Road, Teynampet",
        "services": "SITC of Wet Riser System for their Studio & Corporate Office"
      },
      {
        "name": "M/s. Steelage Industries Ltd Moores Road, Chennai.",
        "services": "Execution of Projects:\nCITI Bank, ANZ Grindlays, SBI & NTPC400KV Sub-Stations."
      },
      {
        "name": "M/s. Blue Dart Express Ltd Eldam Road, Chennai.",
        "services": "SITC of Fire Alarm System"
      },
      {
        "name": "M/s. Schwing Stetter I Pvt Ltd",
        "services": "Fire Hydrant & Pumps Maintenance Sriperumpudhur"
      },
      {
        "name": "M/s. Shriram EPC Ltd Vanagaram, Chennai",
        "services": "SITC of FM 200 System"
      },
      {
        "name": "M/S.FARIDA SHOES Ltd",
        "services": "SITC of Fire Hydrant."
      },
      {
        "name": "M/s. Civicons, Sriram Nagar, Alwarpet, Chennai",
        "services": "SITC of Wetriser System for High Rise building at Nungambakkam High Road (for U.I.C Ltd.)"
      },
      {
        "name": "M/S. MAN TAKRAF (I) LTD",
        "services": "SITC of Fire Protection"
      },
      {
        "name": "MNC German Company Chennai-6",
        "services": "System for Mobile Transfer Conveyor a TNLC, Mines"
      },
      {
        "name": "M/S Steel Shoppe India Private Limited",
        "services": "SITC Fire fighting, Sprinkler& FALM ,PA system"
      },
      {
        "name": "M/S Apex Transworld Computers Pvt Ltd, Chennai",
        "services": "SITC Fire fighting system"
      }
    ]
  },
  {
    "sector": "Warehouse",
    "clients": [
      {
        "name": "M/S Mahindra Logistics Limited, Bandikavanoor, Chennai",
        "services": "SITC of Sprinkler Network & Alarm Network"
      },
      {
        "name": "M/s. Warehouse @ Velliyur",
        "services": "SITC of Fire Hydrant, Alarm System, Pump House & Sprinkler System"
      }
    ]
  },
  {
    "sector": "Fire Vehicles",
    "clients": [
      {
        "name": "M/S. Flowmetallic India Limited Gujarat",
        "services": "SITC of Fire Vehicle Trailer Pump"
      },
      {
        "name": "M/S. Brakes India Ltd, Sholingur",
        "services": "SITC of Fire Vehicle Trailer Pump"
      }
    ]
  },
  {
    "sector": "Telecom",
    "clients": [
      {
        "name": "M/s. Vodafone Essar South Ltd",
        "services": "SITC of Sprinkler System"
      },
      {
        "name": "M/s. Just Dial P Ltd",
        "services": "SITC of CCTV System"
      },
      {
        "name": "M/S. Hutchison Essar South P Ltd",
        "services": "SITC of Sprinkler System"
      },
      {
        "name": "M/S. Verizone, Chennai",
        "services": "SITC of Hydrant, Sprinkler"
      }
    ]
  },
  {
    "sector": "Government",
    "clients": [
      {
        "name": "M/S. State Express Transport Corporation",
        "services": "SITC of FM 200, Alarm System"
      },
      {
        "name": "M/S. National Institute of Ocean Technology",
        "services": "SITC of Fire Alarm System"
      },
      {
        "name": "M/S TANGEDCO LTD, Thirumakottai (Koilkalappal) Gas Turbine Power Station",
        "services": "Supply of Fire Alarm System"
      },
      {
        "name": "M/S ENGINEERING PROJECTS (INDIA) LIMITED, Madurai",
        "services": "Supply of Fire Alarm System"
      }
    ]
  },
  {
    "sector": "Financial",
    "clients": [
      {
        "name": "M/S.HDFC Cards Division",
        "services": "SITC of CO2 Flooding & MTCE"
      },
      {
        "name": "M/s. Steelage Industries Ltd\nMoores road, Chennai.",
        "services": "Execution of Projects:\nCITI Bank, ANZ Grindlays, SBI"
      },
      {
        "name": "M/s. Bank of Baroda Chennai Branches",
        "services": "Supply & Servicing of Fire Extinguishers"
      },
      {
        "name": "M/s UCO Bank, Parry's Cornor, Chennai -",
        "services": "SITC Fire Fighting, Sprinkler and Fire Alarm with PA system"
      }
    ]
  },
  {
    "sector": "Automobile",
    "clients": [
      {
        "name": "M/s. Borg Warner Cooling Systems India Pvt ltd, Sriperambudur",
        "services": "SITC of FM Approved Hydrant, Pump House, Sprinkler"
      },
      {
        "name": "M/S. Ashok Leyland @IITM",
        "services": "Fire Alarm, Sprinkler"
      },
      {
        "name": "M/s. TVS Motors Ltd, Hosur,",
        "services": "SITC of MVWS, Hydrant, Falm"
      }
    ]
  },
  {
    "sector": "Petroleum & Energy",
    "clients": [
      {
        "name": "M/s. Siemens Ltd, Nungambakkam, Chennai",
        "services": "SITC of MVWS, Hydrant, Falm"
      },
      {
        "name": "M/s. Siemens Ltd, Proj: TS TRANSCO, Mydaram",
        "services": "SITC of Hydrant, Fire Alarm, Extinguisher"
      },
      {
        "name": "M/s. Siemens Ltd, Proj: M/s. KSEB, Cochi",
        "services": "SITC of Fire Alarm, Extinguisher"
      },
      {
        "name": "M/s. Chemplast Sanmar Ltd, Cuddalore",
        "services": "SITC of HVWS"
      },
      {
        "name": "M/s. Luiva Engineers Ltd. Subsidiary of Skoda Czech, Kilpauk Garden, Chennai.",
        "services": "SITC of Fire Alarm& Automatic CO2 Flooding System for TNEB Hydro"
      },
      {
        "name": "M/s. Steelage Industries Ltd Moores Road, Chennai.",
        "services": "Execution of Projects:\nNTPC400KV Sub-stations"
      }
    ]
  },
  {
    "sector": "Media & Printing Press",
    "clients": [
      {
        "name": "M/s. The Daily Thanthi Maraimalai Nagar – 603 209",
        "services": "SITC of Fire Alarm System"
      }
    ]
  }
];

export const otherSectors = [
  "Cement & power",
  "Chemicals & pharma",
  "Petroleum",
  "Infrastructure",
  "Residential",
  "Retail",
  "Warehousing",
  "Government",
  "Education",
];

const c = (name, file, sector) => ({ name, logo: L(file), sector });

// Every file in seed-assets/client logos, matched to a sector by name.
export const clientLogos = [
  c("Apollo Speciality Hospital", "apollo speciality.jpg", "healthcare"),
  c("CMC Vellore", "cmc.jpg", "healthcare"),
  c("CMC Vellore – Dr. Paul Brand Centre", "cmc.png", "healthcare"),
  c("Vee Care Hospital", "v care.jpg", "healthcare"),
  c("B. Braun", "b braun.jpg", "healthcare"),
  c("Johnson & Johnson", "j&j.JPG", "healthcare"),
  c("Karpagam College of Pharmacy", "karpagam medical college.jpg", "healthcare"),
  c("Zoho", "zoho.png", "it"),
  c("Kumaran Systems", "kumaran systems.jpg", "it"),
  c("Justdial", "just dial.jpg", "it"),
  c("TE Software", "te software.JPG", "it"),
  c("Bank of Baroda", "BOB.jpg", "banking"),
  c("Siemens", "siemens.jpg", "engineering"),
  c("Brakes India", "brakes india.gif", "engineering"),
  c("TVS Electronics", "tvs electronics.JPG", "engineering"),
  c("Harita", "Harita.JPG", "engineering"),
  c("Tube Investments of India", "Tube investments of india logo.png", "engineering"),
  c("BorgWarner", "BorgWarner.svg.png", "engineering"),
  c("Schwing Stetter", "schwing stetter.jpg", "engineering"),
  c("Shriram EPC", "shriram epc.jpg", "engineering"),
  c("IVRCL", "ivrcl.jpg", "engineering"),
  c("Tata Projects", "tata Project logo.png", "engineering"),
  c("Taoka", "taoka.JPG", "engineering"),
  c("SPEL Semiconductor", "spel.JPG", "engineering"),
  c("Halda – Rayala Corporation", "halda.jpg", "engineering"),
  c("ETA", "eta.png", "engineering"),
  c("BKR Grand Hotel", "BKR.png", "hospitality"),
  c("Park Plaza", "park plaza.jpg", "hospitality"),
  c("The Pride Hotel", "pride hotel.jpg", "hospitality"),
  c("Harrisons", "harrison.jpg", "hospitality"),
  c("Quality Inn Sabari", "sabari inn.jpg", "hospitality"),
  c("Sabari", "sabari.jpg", "hospitality"),
  c("Wonderla", "wonderla.png", "hospitality"),
  c("Mayajaal", "mayajall.jpg", "hospitality"),
  c("Andhra Club", "andhra club.jpg", "hospitality"),
  c("MVRC Hall", "mvrc hall.JPG", "hospitality"),
  c("Raj TV", "raj tv.jpg", "hospitality"),
  c("Vijay TV", "vijay-tv.png", "hospitality"),
  c("Mentor Media", "mentor.JPG", "hospitality"),
  c("Hutch", "hutch.jpg", "telecom"),
  c("Indus", "indus.jpg", "telecom"),
  c("C-DOT Alcatel Research Centre", "cdot alcatel.jpg", "telecom"),
  c("Aster", "aster.JPG", "telecom"),
  c("Parle Agro", "Parle_Agro_Logo.png", "others"),
  c("Hatsun Agro Product", "hatsun hap-logo.png", "others"),
  c("Asian Paints", "asian paints.jpg", "others"),
  c("Madura Coats", "madura coats.jpg", "others"),
  c("Ramco Cement", "ramco.jpg", "others"),
  c("Zuari Cement", "zuari cement.jpg", "others"),
  c("SPIC Pharma", "spic.jpg", "others"),
  c("Vinkem", "vinkem.JPG", "others"),
  c("Pon Pure Chemicals Group", "Pon pure group.png", "others"),
  c("Sara Lee", "saralee.JPG", "others"),
  c("Hirdaramani Group", "regency.JPG", "others"),
  c("Steel Shoppe", "steel shopee logo.jpeg", "others"),
  c("Star Boxes", "star boxes.jpg", "others"),
  c("Kenmore", "kenmore.jpg", "others"),
  c("Bhoomi & Buildings", "bhoomi.jpg", "others"),
  c("Baashyaam", "bashyam.png", "others"),
  c("Antony Associates", "anto.jpg", "others"),
  c("Blue Dart", "Blue dart.jpg", "others"),
  c("Jet Airways", "jet airways.jpg", "others"),
  c("American International School Chennai", "american school.JPG", "others"),
  c("Karpagam University", "karpagam university.jpg", "others"),
  c("Karunya University", "karunya.JPG", "others"),
  c("Villgro", "villgro.JPG", "others"),
];

// Named clients from the doc without a logo file: shown as text.
export const textClients = [
  { name: "Hyatt Regency Chennai", sector: "hospitality" },
  { name: "TCS", sector: "it" },
  { name: "Oracle", sector: "it" },
  { name: "HDFC Cards", sector: "banking" },
  { name: "TVS Motor", sector: "engineering" },
  { name: "Homi Bhabha Cancer Hospital", sector: "healthcare" },
  { name: "Vodafone", sector: "telecom" },
];

// Home trust strip: the doc's named logos first, then everything else.
const trustFirst = ["Apollo Speciality Hospital", "CMC Vellore", "Siemens", "Bank of Baroda", "Brakes India"];
export const trustLogos = [
  ...trustFirst.map((n) => clientLogos.find((l) => l.name === n)),
  ...clientLogos.filter((l) => !trustFirst.includes(l.name)),
];

export const regionalPresence = [
  { state: "Tamil Nadu", cities: ["Chennai", "Coimbatore", "Madurai", "Hosur", "Sriperumbudur", "Cuddalore", "Kodaikanal"] },
  { state: "Andhra Pradesh", cities: ["Nellore", "Vizag", "Rajahmundry", "Sri City"] },
  { state: "Telangana", cities: ["Hyderabad"] },
  { state: "Karnataka", cities: ["Bengaluru", "Mysuru"] },
  { state: "Kerala", cities: ["Kochi"] },
  { state: "Puducherry", cities: [] },
  { state: "Gujarat", cities: [] },
  { state: "Odisha", cities: [] },
  { state: "Uttar Pradesh", cities: ["Varanasi"] },
];
