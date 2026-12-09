export interface Project {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery: string[];
  tech: string[];
  category: string;
  liveUrl: string;
  githubUrl: string;
  features: string[];
  challenges: string;
  duration: string;
  role: string;
  year: string;
}


export const projects: Project[] = [
  {
    id: 1,
    slug: "themee-marketplace",
    title: "Themee - Digital Asset Marketplace",
    shortDescription:
      "A digital marketplace for discovering and exploring premium website templates, Laravel projects, UI kits, scripts, and ready-to-use digital assets.",
    fullDescription:
      "Themee is a digital asset marketplace designed for developers and businesses looking for ready-made digital solutions. The platform organizes digital products into categories such as web templates, Laravel projects, React applications, PHP CMS, and dashboard templates. Users can explore featured products, browse categories, and search for digital assets through a centralized marketplace.",
    image: "/img/themee.jpg",
    gallery: [
      "/img/themee.jpg",
      "/img/themee-2.jpg",
      "/img/themee-3.jpg"
    ],
    tech: ["PHP", "Laravel", "MySQL", "JavaScript", "Bootstrap 5"],
    category: "Laravel",
    liveUrl: "https://themee.com/",
    githubUrl: "",
    features: [
      "Digital product marketplace",
      "Category-based product browsing",
      "Product search functionality",
      "Featured product listings",
      "Multiple digital asset categories",
      "Product details and discovery",
      "Developer-focused marketplace interface"
    ],
    challenges:
      "Organizing different types of digital products into a structured marketplace while maintaining a consistent browsing experience and scalable product architecture.",
    duration: "—",
    role: "Full Stack Developer",
    year: "—"
  },

  {
    id: 2,
    slug: "booksnexa",
    title: "BooksNexa - Online Bookstore & Stationery",
    shortDescription:
      "A complete online bookstore and stationery e-commerce platform with product management, order processing, payment integration, and courier automation.",
    fullDescription:
      "BooksNexa is a Laravel-based e-commerce platform developed for selling books and stationery products online. The platform provides a complete shopping experience with organized product catalogs, book categories, authors, stationery sections, promotional banners, and a streamlined ordering process. It also includes administrative tools for managing products, inventory, orders, website content, and store settings.",
    image: "/img/booksnexa.jpg",
    gallery: [
      "/img/booksnexa.jpg",
      "/img/booksnexa-2.jpg",
      "/img/booksnexa-3.jpg"
    ],
    tech: [
      "PHP",
      "Laravel",
      "MySQL",
      "JavaScript",
      "Bootstrap 5",
      "SSLCommerz",
      "Steadfast API"
    ],
    category: "Laravel",
    liveUrl: "https://booksnexa.com/",
    githubUrl: "",
    features: [
      "Online bookstore and stationery store",
      "Book, author and category management",
      "Product catalog and inventory management",
      "Shopping cart and order processing",
      "Payment gateway integration",
      "Steadfast courier integration",
      "Promotional banners and homepage management",
      "Administrative dashboard",
      "Website content and settings management",
      "Responsive shopping experience"
    ],
    challenges:
      "Building a complete e-commerce workflow involving product management, inventory, payment processing, and courier integration while keeping the storefront responsive and database operations efficient.",
    duration: "—",
    role: "Full Stack Developer",
    year: "—"
  },

  {
    id: 3,
    slug: "payvid-learning-management-system",
    title: "Payvid - Learning Management System",
    shortDescription:
      "An online learning platform featuring course catalogs, instructor profiles, categorized learning programs, course pricing, and student learning workflows.",
    fullDescription:
      "Payvid LMS is an online education platform designed to bring courses, instructors, and learners together in one place. The platform provides categorized courses across web development, graphic design, digital marketing, data science, and mobile application development. It features course listings, instructor information, course details, pricing, and an organized learning experience.",
    image: "/img/payvid-lms.jpg",
    gallery: [
      "/img/payvid-lms.jpg",
      "/img/payvid-lms-2.jpg",
      "/img/payvid-lms-3.jpg"
    ],
    tech: ["PHP", "Laravel", "MySQL", "JavaScript", "Bootstrap 5"],
    category: "Laravel",
    liveUrl: "https://payvid.org/lms/",
    githubUrl: "",
    features: [
      "Online course catalog",
      "Course category management",
      "Instructor profiles",
      "Course details and pricing",
      "Course discovery and browsing",
      "Student-oriented learning interface",
      "Responsive course listing pages"
    ],
    challenges:
      "Structuring educational content, course categories, instructor information, and pricing into an organized learning experience that can accommodate different types of courses.",
    duration: "—",
    role: "Full Stack Developer",
    year: "—"
  },

  {
    id: 4,
    slug: "safina-park-management",
    title: "Safina Park & Resort - Management System",
    shortDescription:
      "A comprehensive hospitality and amusement park management solution covering ticketing, inventory, hotel booking, HR, payroll, and operational management.",
    fullDescription:
      "Safina Park & Resort is a multi-module business management project developed to support the operational activities of a large amusement park and hospitality business. The solution covers multiple business departments, including inventory, requisition, human resources, payroll, fingerprint-based attendance, ticketing, parking management, and hotel booking. The public website also presents park attractions, resort facilities, packages, restaurant services, and visitor information.",
    image: "/img/safina-park.jpg",
    gallery: [
      "/img/safina-park.jpg",
      "/img/safina-park-2.jpg",
      "/img/safina-park-3.jpg"
    ],
    tech: ["PHP", "Laravel", "MySQL", "JavaScript", "Bootstrap 5"],
    category: "Laravel",
    liveUrl: "https://safinapark.com/",
    githubUrl: "",
    features: [
      "Park ticketing management",
      "Inventory and stock management",
      "Requisition management",
      "Human resource management",
      "Payroll management",
      "Fingerprint-based attendance",
      "Parking management",
      "Hotel and resort booking",
      "Restaurant and hospitality operations",
      "Multiple departmental workflows"
    ],
    challenges:
      "Managing multiple operational departments within a unified system while maintaining organized records, interconnected workflows, and efficient data handling.",
    duration: "—",
    role: "Full Stack Developer",
    year: "—"
  },

  {
    id: 5,
    slug: "gjus-ngo-website",
    title: "GJUS - NGO & Organizational Website",
    shortDescription:
      "An organizational website presenting NGO programs, development activities, committees, branch offices, career opportunities, and public information.",
    fullDescription:
      "GJUS is a corporate-style organizational website for Grameen Jano Unnayan Sangstha, a voluntary development organization working in Bangladesh. The website provides information about the organization's history, vision, mission, management committees, development programs, donor activities, operational locations, and organizational news. It serves as a centralized information platform for visitors, beneficiaries, and stakeholders.",
    image: "/img/gjus.jpg",
    gallery: [
      "/img/gjus.jpg",
      "/img/gjus-2.jpg",
      "/img/gjus-3.jpg"
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
    category: "Web Development",
    liveUrl: "https://www.gjus-bd.org/",
    githubUrl: "",
    features: [
      "Organizational profile and history",
      "Vision, mission and core values",
      "Management committee information",
      "Development program presentation",
      "Donor and project information",
      "Branch office directory",
      "News and organizational updates",
      "Career information",
      "Contact and information pages"
    ],
    challenges:
      "Presenting a large amount of organizational information in a structured navigation system while maintaining accessibility and a consistent content experience.",
    duration: "—",
    role: "Web Developer",
    year: "—"
  },

  {
    id: 6,
    slug: "perfect-safety-corporate-website",
    title: "Perfect Safety - Corporate & PPE Website",
    shortDescription:
      "A professional corporate website showcasing industrial uniforms, safety garments, PPE products, manufacturing capabilities, and business services.",
    fullDescription:
      "Perfect Safety is a corporate website for a manufacturer and distributor of uniforms and industrial safety garments. The platform presents the company's manufacturing capabilities, product collections, customization services, and business partnerships. It highlights products such as coveralls, FR shirts and pants, winter jackets, and other workplace safety solutions, helping business customers explore products and request quotations.",
    image: "/img/perfect-safety.jpg",
    gallery: [
      "/img/perfect-safety.jpg",
      "/img/perfect-safety-2.jpg",
      "/img/perfect-safety-3.jpg"
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
    category: "Web Development",
    liveUrl: "https://perfectppe.com/",
    githubUrl: "",
    features: [
      "Corporate company presentation",
      "Safety garment product showcase",
      "Product category navigation",
      "Manufacturing and service information",
      "Brand and partner showcase",
      "Product inquiry functionality",
      "Request a quote interface",
      "Responsive corporate layout"
    ],
    challenges:
      "Presenting a diverse industrial product portfolio and manufacturing services through a professional business-focused interface.",
    duration: "—",
    role: "Web Developer",
    year: "—"
  },

  {
    id: 7,
    slug: "geebee-garments",
    title: "Geebee Garments - Corporate Website",
    shortDescription:
      "An international garment manufacturing corporate website showcasing production capabilities, manufacturing facilities, services, and sustainability initiatives.",
    fullDescription:
      "Geebee Garments is a corporate website representing an international apparel manufacturing business. The platform highlights the company's manufacturing capacity, production facilities, workforce, and global business presence. It also presents services covering apparel development, sourcing, production, embroidery, washing, quality management, and sustainable manufacturing practices.",
    image: "/img/geebee-garments.jpg",
    gallery: [
      "/img/geebee-garments.jpg",
      "/img/geebee-garments-2.jpg",
      "/img/geebee-garments-3.jpg"
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
    category: "Web Development",
    liveUrl: "https://www.geebeegarments.ae/",
    githubUrl: "",
    features: [
      "Corporate brand presentation",
      "Manufacturing capability showcase",
      "Production facilities overview",
      "Apparel development and sourcing services",
      "Product and manufacturing information",
      "Sustainability information",
      "Quality management presentation",
      "Global business communication"
    ],
    challenges:
      "Structuring complex manufacturing information, service descriptions, and corporate content into a professional international business website.",
    duration: "—",
    role: "Web Developer",
    year: "—"
  },

  {
    id: 8,
    slug: "jahids-ict-education-care",
    title: "Jahid's ICT Education Care",
    shortDescription:
      "An educational and career development platform offering ICT courses, DUET admission preparation, computer job preparation, resources, and digital services.",
    fullDescription:
      "Jahid's ICT Education Care is an educational and professional development platform designed to provide ICT learning resources, academic guidance, and career preparation services. The website organizes different learning programs, including HSC ICT, diploma engineering, computer applications, DUET admission preparation, and professional training. It also provides job preparation resources, scholarship consultation, private tutoring, and additional digital services through an organized bilingual interface.",
    image: "/img/jahids-ict.jpg",
    gallery: [
      "/img/jahids-ict.jpg",
      "/img/jahids-ict-2.jpg",
      "/img/jahids-ict-3.jpg"
    ],
    tech: ["Next.js", "React", "TypeScript", "JavaScript", "CSS3"],
    category: "React",
    liveUrl: "https://jahids-ict-care.vercel.app/",
    githubUrl: "",
    features: [
      "ICT course information and categorization",
      "HSC ICT learning resources",
      "DUET admission preparation hub",
      "Diploma engineering training information",
      "Computer job preparation resources",
      "Government and private job information",
      "Scholarship consultation services",
      "Private tutor service information",
      "Bilingual interface",
      "Responsive educational layout"
    ],
    challenges:
      "Organizing multiple educational and professional services into a structured platform with clear navigation and accessible information for different user groups.",
    duration: "—",
    role: "Full Stack Developer",
    year: "—"
  },

  {
    id: 9,
    slug: "sretti-training-institute",
    title: "SRETTI - Research & Technical Training Institute",
    shortDescription:
      "A professional training institute website presenting caregiver training, certification programs, institutional information, and career development opportunities.",
    fullDescription:
      "SRETTI is an institutional website for Shomman Research and Technical Training Institute. The platform presents its mission, vision, training objectives, and caregiver development initiatives. It highlights training and certification information, caregiver-related services, and opportunities to develop skilled human resources for local and international employment. The website supports both Bangla and English content.",
    image: "/img/sretti.jpg",
    gallery: [
      "/img/sretti.jpg",
      "/img/sretti-2.jpg",
      "/img/sretti-3.jpg"
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
    category: "Web Development",
    liveUrl: "https://sretti.org/",
    githubUrl: "",
    features: [
      "Institutional profile and presentation",
      "Mission, vision and objectives",
      "Caregiver training information",
      "Training and certification showcase",
      "Caregiver service information",
      "Bangla and English content",
      "Responsive institutional layout"
    ],
    challenges:
      "Presenting educational and professional training information in a clear, accessible format while supporting bilingual content and different service categories.",
    duration: "—",
    role: "Web Developer",
    year: "—"
  },

  {
    id: 10,
    slug: "zhong-you-textile",
    title: "Zhong You Textile - Corporate Website",
    shortDescription:
      "An international textile business website showcasing fabric sourcing, product development, manufacturing capabilities, global operations, and sustainability.",
    fullDescription:
      "China Zhong You Textile Co. Ltd. is an international corporate website representing a textile and fabric sourcing business. The website presents the company's industry experience, global business presence, production capabilities, and sourcing services. It highlights woven fabric solutions for shirts, blouses, denim, and specialty textiles, alongside its commitment to quality, reliable delivery, responsible sourcing, and sustainable business practices.",
    image: "/img/zhong-you.jpg",
    gallery: [
      "/img/zhong-you.jpg",
      "/img/zhong-you-2.jpg",
      "/img/zhong-you-3.jpg"
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
    category: "Web Development",
    liveUrl: "https://zhongyou.org/",
    githubUrl: "",
    features: [
      "International corporate presentation",
      "Textile and fabric product showcase",
      "Fabric sourcing information",
      "Product development services",
      "Manufacturing capability presentation",
      "Global business presence",
      "Sustainability information",
      "Corporate service overview"
    ],
    challenges:
      "Communicating an international textile business's diverse services, manufacturing capabilities, and global operations through a professional corporate interface.",
    duration: "—",
    role: "Web Developer",
    year: "—"
  }
];

export function getProjectBySlug(
  slug: string
): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

