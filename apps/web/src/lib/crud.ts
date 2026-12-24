import { prisma } from "./db";

export type ModelName =
  | "service"
  | "product"
  | "project"
  | "technology"
  | "industry"
  | "teamMember"
  | "testimonial"
  | "fAQ"
  | "client"
  | "solution"
  | "pricingPlan"
  | "sEO"
  | "setting"
  | "homepageSection"
  | "blog"
  | "blogCategory"
  | "job"
  | "application"
  | "contact"
  | "newsletter"
  | "media"
  | "user"
  | "role"
  | "auditLog"
  | "founder"
  | "partner"
  | "processStep"
  | "statistic";

export interface CrudConfig {
  model: ModelName;
  publicListFilter?: Record<string, unknown>;
  include?: Record<string, unknown>;
  searchFields?: string[];
  slugField?: string;
  auditEntity?: string;
  hasSortOrder?: boolean;
  omitFields?: string[];
}

function delegate(model: ModelName): any {
  return (prisma as any)[model];
}

export const FALLBACK_PROJECTS = [
  {
    id: "proj-sk-software-solution",
    title: "SK Software Solution",
    slug: "sk-software-solution",
    clientName: "Partner Company",
    overview: "Leading IT services & software development partner collaborating with MBD Solutions to build robust technology solutions.",
    problem: "Growing businesses require end-to-end technology infrastructure, specialized full-stack engineering, and ongoing maintenance capabilities.",
    solution: "SK Software Solution partnered with MBD Solutions to co-deliver comprehensive software solutions, cloud architecture, and technical consultation.",
    features: ["Software Engineering", "Full-Stack Web Development", "Cloud Architecture", "Enterprise Solutions", "IT Consulting"],
    techStack: ["React", "Node.js", "TypeScript", "Cloud", "Enterprise Systems"],
    timeline: "Strategic Partner",
    results: ["Strategic Technology Partnership", "Joint Product Delivery", "Expanded Solution Offerings"],
    clientReview: "SK Software Solution is a valued technology partner collaborating with MBD Solutions to build modern software solutions.",
    liveDemoUrl: "https://www.sksoftwaresolution.com/",
    coverImage: "/assets/images/portfolio/sk-software-solution.svg",
    category: "Partner Companies",
    relationshipLabel: "Partner Company",
    isFeatured: true,
    status: "PUBLISHED",
    sortOrder: 1,
  },
  {
    id: "proj-eazyhands",
    title: "EazyHands",
    slug: "eazyhands",
    clientName: "EazyHands Services",
    overview: "On-demand doorstep services and skilled labor platform offering reliable home repairs, maintenance, and technical assistance.",
    problem: "Households and businesses face challenges finding verified, skilled, and punctual service professionals at transparent prices.",
    solution: "EazyHands provides an instant online service booking platform connecting customers with vetted service experts, clear pricing, and automated dispatching.",
    features: ["On-demand Service Booking", "Verified Expert Network", "Transparent Pricing", "Instant Scheduling", "Customer Support Portal"],
    techStack: ["React", "Node.js", "Web Platform", "REST API", "Tailwind CSS"],
    timeline: "3 weeks",
    results: ["Seamless Doorstep Booking", "Increased Customer Satisfaction", "Streamlined Service Dispatch"],
    clientReview: "EazyHands simplifies home and office maintenance with easy online booking and trusted professionals.",
    liveDemoUrl: "https://www.eazyhands.com/",
    coverImage: "/assets/images/portfolio/eazyhands.svg",
    category: "Applications",
    relationshipLabel: "Project",
    isFeatured: true,
    status: "PUBLISHED",
    sortOrder: 2,
  },
  {
    id: "proj-ismart9ja",
    title: "iSmart9ja",
    slug: "ismart9ja",
    clientName: "iSmart9ja Technologies",
    overview: "Smart digital solution platform delivering innovative tech integration, web portal services, automated utilities, and digital platform tools.",
    problem: "Users needed a central, easy-to-use digital portal for accessing integrated online services, digital assets, and automated tech utilities.",
    solution: "iSmart9ja delivers a high-speed web application with intuitive navigation, automated transaction processing, and responsive mobile layout.",
    features: ["Smart Tech Utilities", "Integrated Digital Portal", "Automated Workflows", "Secure User Accounts", "Responsive Web App"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "Node.js"],
    timeline: "4 weeks",
    results: ["Faster Digital Service Access", "Enhanced User Engagement", "High Uptime Platform"],
    clientReview: "iSmart9ja offers a fast, reliable digital platform empowering users with smart web tools.",
    liveDemoUrl: "https://www.ismart9ja.com/",
    coverImage: "/assets/images/portfolio/ismart9ja.svg",
    category: "Web Development",
    relationshipLabel: "Project",
    isFeatured: true,
    status: "PUBLISHED",
    sortOrder: 3,
  },
  {
    id: "proj-ocean-plastic",
    title: "Ocean Plastic",
    slug: "ocean-plastic",
    clientName: "Ocean Plastic Recycling Initiative",
    overview: "Sustainability and eco-friendly platform dedicated to ocean plastic recycling awareness, environmental impact tracking, and green product showcase.",
    problem: "Environmental organizations needed a compelling digital presence to raise awareness on ocean waste, showcase recycled product innovations, and drive eco-contributions.",
    solution: "Ocean Plastic created an interactive, visual web platform highlighting ocean cleanup initiatives, recycled product catalogs, and sustainability resources.",
    features: ["Impact Awareness Showcase", "Eco Product Catalog", "Sustainability Metrics", "Community Engagement", "Clean UX Design"],
    techStack: ["React", "Next.js", "Tailwind CSS", "Web Platform", "Analytics"],
    timeline: "2 weeks",
    results: ["Global Environmental Reach", "Increased Awareness & Support", "Modern Green Branding"],
    clientReview: "Ocean Plastic showcases the power of technology in promoting marine conservation and sustainability.",
    liveDemoUrl: "https://www.oceanplastic.online/",
    coverImage: "/assets/images/portfolio/ocean-plastic.svg",
    category: "Web Development",
    relationshipLabel: "Project",
    isFeatured: true,
    status: "PUBLISHED",
    sortOrder: 4,
  },
  {
    id: "proj-organic-chakki",
    title: "Organic Chakki",
    slug: "organic-chakki",
    clientName: "Organic Chakki Fresh Foods",
    overview: "D2C organic food e-commerce storefront offering 100% natural, stone-milled flours, whole grains, pulses, and health foods delivered straight to homes.",
    problem: "Consumers seeking unadulterated, freshly ground flour lacked a trusted online source for ordering custom-milled organic grains directly from traditional chakkis.",
    solution: "Organic Chakki provides an e-commerce platform with product catalogs, custom grain selection, secure online payments, and doorstep delivery logistics.",
    features: ["Fresh Stone-Milled Grain Ordering", "Organic Product Catalog", "Secure Checkout & Payments", "Doorstep Delivery Tracking", "Nutritional Information"],
    techStack: ["Next.js", "Tailwind CSS", "E-commerce", "Payment Gateway Integration", "Node.js"],
    timeline: "3 weeks",
    results: ["Direct-to-Consumer Growth", "High Repeat Customer Rate", "Seamless Online Ordering"],
    clientReview: "Organic Chakki connects families with healthy, freshly milled organic grains via a smooth shopping experience.",
    liveDemoUrl: "https://organicchakki.in/",
    coverImage: "/assets/images/portfolio/organic-chakki.svg",
    category: "E-commerce",
    relationshipLabel: "Project",
    isFeatured: true,
    status: "PUBLISHED",
    sortOrder: 5,
  },
  {
    id: "proj-xtrade",
    title: "XTrade",
    slug: "xtrade",
    clientName: "XTrade Tech",
    overview: "Next-generation Web3 asset trading web application featuring real-time market data tracking, digital asset analytics, and interactive trading dashboard.",
    problem: "Traders required a lightweight, ultra-responsive web trading interface to monitor live market trends, view interactive charts, and execute digital transactions.",
    solution: "XTrade delivers a high-speed React/Next.js trading platform interface deployed on Vercel with live market widgets, wallet indicators, and responsive charts.",
    features: ["Real-Time Market Tracking", "Web3 Asset Analytics", "Interactive Charting UI", "Portfolio Overview", "Ultra-Fast Vercel Edge Performance"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Web3", "Vercel"],
    timeline: "3 weeks",
    results: ["Sub-Second Data Refresh", "Sleek Dark Theme UI", "High Performance Web Application"],
    clientReview: "XTrade brings modern, responsive financial trading UI to traders around the world.",
    liveDemoUrl: "https://xtrade-pi.vercel.app/",
    coverImage: "/assets/images/portfolio/xtrade.svg",
    category: "Applications",
    relationshipLabel: "Project",
    isFeatured: true,
    status: "PUBLISHED",
    sortOrder: 6,
  },
  {
    id: "proj-doctorcare-pro-platform",
    title: "DoctorCare Pro Platform",
    slug: "doctorcare-pro-platform",
    clientName: "Multi-clinic Healthcare Clients",
    overview: "A complete doctor and clinic management platform with appointment booking, patient registration, and WhatsApp-enabled communication.",
    problem: "Clinics relied on phone calls and paper registers, leading to missed appointments and disorganized patient records.",
    solution: "MBD Solutions delivered DoctorCare Pro with online booking, digital patient records, reviews, and staff-friendly admin tools.",
    features: ["Appointment booking", "Patient registration", "Doctor profiles", "Reviews", "WhatsApp integration"],
    techStack: ["Next.js", "NestJS", "PostgreSQL", "Tailwind CSS"],
    timeline: "3 weeks",
    results: ["Faster appointment booking", "Reduced front-desk load", "Improved patient experience"],
    clientReview: "MBD Solutions built our clinic website and appointment system. Patients love booking online. Highly recommended! — Dr. Rajesh Sharma, Clinic Owner, Bhopal",
    liveDemoUrl: "/demos/doctor-care-pro/index.html",
    coverImage: "/assets/images/hospital-management-system.png",
    category: "Web Development",
    relationshipLabel: "Project",
    isFeatured: true,
    status: "PUBLISHED",
    sortOrder: 7,
  },
  {
    id: "proj-fitzone-gym-management",
    title: "FitZone Gym Management",
    slug: "fitzone-gym-management",
    clientName: "Fitness Centers",
    overview: "Membership, attendance, trainer, and plan management for modern gyms.",
    problem: "Gym owners struggled with manual membership tracking and inconsistent attendance records.",
    solution: "FitZone Gym introduced digital membership plans, BMI tools, trainer profiles, and attendance workflows.",
    features: ["Membership plans", "BMI calculator", "Attendance", "Trainer profiles", "WhatsApp join"],
    techStack: ["React", "Node.js", "PostgreSQL"],
    timeline: "2 weeks",
    results: ["Automated membership tracking", "Hours saved weekly on attendance", "Professional online presence"],
    clientReview: "Our gym membership system is smooth and easy to use. Attendance tracking saved us hours every week. — Amit Verma, Gym Owner, Indore",
    liveDemoUrl: "/demos/fitzone-gym/index.html",
    coverImage: "/assets/images/business-enterprise.png",
    category: "Applications",
    relationshipLabel: "Project",
    isFeatured: true,
    status: "PUBLISHED",
    sortOrder: 8,
  },
  {
    id: "proj-foodhub-restaurant-platform",
    title: "FoodHub Restaurant Platform",
    slug: "foodhub-restaurant-platform",
    clientName: "Restaurant Owners",
    overview: "Online ordering, digital menu, and table reservation platform for restaurants.",
    problem: "Restaurants lost orders due to phone-only workflows and lacked a strong digital menu experience.",
    solution: "FoodHub Restaurant enabled online ordering, reservations, galleries, and WhatsApp order flows.",
    features: ["Online ordering", "Table reservation", "Digital menu", "Reviews", "WhatsApp orders"],
    techStack: ["Next.js", "NestJS", "PostgreSQL"],
    timeline: "2 weeks",
    results: ["Online orders increased by 40%", "Fewer order errors", "Better customer engagement"],
    clientReview: "Restaurant ordering system increased our online orders by 40%. Great support from Kuldeep and team. — Priya Patel, Restaurant Owner, Ujjain",
    liveDemoUrl: "/demos/foodhub-restaurant/index.html",
    coverImage: "/assets/images/digital-marketing.png",
    category: "E-commerce",
    relationshipLabel: "Project",
    isFeatured: true,
    status: "PUBLISHED",
    sortOrder: 9,
  },
  {
    id: "proj-labour-erp-contractors",
    title: "Labour ERP for Contractors",
    slug: "labour-erp-contractors",
    clientName: "Labour Contractors",
    overview: "Workforce registration, attendance, and payroll automation for contractors managing large teams.",
    problem: "Contractors managing 200+ workers relied on spreadsheets and manual payroll calculations.",
    solution: "A labour ERP with registration, attendance, contractor portals, and automated payroll.",
    features: ["Worker registration", "Attendance", "Payroll", "Contractor portal", "Reports"],
    techStack: ["Next.js", "NestJS", "PostgreSQL"],
    timeline: "4 weeks",
    results: ["Payroll automation", "Error-free settlements", "Workforce visibility"],
    clientReview: "Labour ERP helped us manage 200+ workers effortlessly. Payroll is now automated and error-free. — Suresh Yadav, Contractor, Gwalior",
    liveDemoUrl: "/demos/labour-management/index.html",
    coverImage: "/assets/images/business-enterprise.png",
    category: "Applications",
    relationshipLabel: "Project",
    isFeatured: true,
    status: "PUBLISHED",
    sortOrder: 10,
  },
];

export async function findAll(
  config: CrudConfig,
  query: Record<string, string> = {},
  publicOnly = false,
) {
  const page = Math.max(1, parseInt(query.page || "1", 10));
  const limit = Math.min(100, Math.max(1, parseInt(query.limit || "50", 10)));
  const skip = (page - 1) * limit;
  const where: any = {};

  if (publicOnly && config.publicListFilter && query.status !== "ALL") {
    Object.assign(where, config.publicListFilter);
  }
  if (query.status && query.status !== "ALL") where.status = query.status;
  if (query.category) where.category = query.category;
  if (query.isActive) where.isActive = query.isActive === "true";
  if (query.isFeatured) where.isFeatured = query.isFeatured === "true";
  if (query.isLeadership) where.isLeadership = query.isLeadership === "true";
  if (query.isInternship) where.isInternship = query.isInternship === "true";
  if (query.search && config.searchFields?.length) {
    where.OR = config.searchFields.map((field) => ({
      [field]: { contains: query.search, mode: "insensitive" },
    }));
  }

  const orderBy =
    config.hasSortOrder === false
      ? { createdAt: "desc" as const }
      : query.sortBy
        ? { [query.sortBy]: query.sortOrder === "asc" ? "asc" : "desc" }
        : { sortOrder: "asc" as const };

  const d = delegate(config.model);
  try {
    const [data, total] = await Promise.all([
      d.findMany({
        where,
        include: config.include,
        orderBy,
        skip,
        take: limit,
      }),
      d.count({ where }),
    ]);

    let finalData = data;
    if (config.model === "project" && publicOnly && (!data || data.length === 0)) {
      finalData = FALLBACK_PROJECTS;
      if (query.category && query.category !== "ALL") {
        finalData = FALLBACK_PROJECTS.filter((p) => p.category === query.category);
      }
    }

    const cleaned = config.omitFields?.length
      ? finalData.map((item: any) => {
          const copy = { ...item };
          config.omitFields!.forEach((f) => delete copy[f]);
          return copy;
        })
      : finalData;

    return {
      data: cleaned,
      meta: { page, limit, total: finalData.length || total, totalPages: Math.ceil((finalData.length || total) / limit) },
    };
  } catch {
    if (config.model === "project") {
      let filtered = FALLBACK_PROJECTS;
      if (query.category && query.category !== "ALL") {
        filtered = FALLBACK_PROJECTS.filter((p) => p.category === query.category);
      }
      return {
        data: filtered,
        meta: { page: 1, limit, total: filtered.length, totalPages: 1 },
      };
    }
    return { data: [], meta: { page: 1, limit, total: 0, totalPages: 0 } };
  }
}

export async function findOne(
  config: CrudConfig,
  idOrSlug: string,
  publicOnly = false,
) {
  try {
    const where: any = config.slugField
      ? {
          OR: [{ id: idOrSlug }, { [config.slugField]: idOrSlug }],
          ...(publicOnly ? config.publicListFilter || {} : {}),
        }
      : { id: idOrSlug };

    const item = await delegate(config.model).findFirst({
      where,
      include: config.include,
    });
    if (item) {
      if (config.omitFields?.length) {
        const copy = { ...item };
        config.omitFields.forEach((f) => delete copy[f]);
        return copy;
      }
      return item;
    }
  } catch {
    // fallback
  }

  if (config.model === "project") {
    const fallback = FALLBACK_PROJECTS.find(
      (p) => p.id === idOrSlug || p.slug === idOrSlug,
    );
    if (fallback) return fallback;
  }

  throw new Error(`${config.auditEntity || config.model} not found`);
}

export async function create(config: CrudConfig, data: any, userId?: string) {
  const item = await delegate(config.model).create({ data });
  if (userId && config.auditEntity) {
    await prisma.auditLog.create({
      data: {
        userId,
        action: "CREATE",
        entity: config.auditEntity,
        entityId: item.id,
        details: { id: item.id },
      },
    });
  }
  return item;
}

export async function update(
  config: CrudConfig,
  id: string,
  data: any,
  userId?: string,
) {
  await findOne(config, id);
  const item = await delegate(config.model).update({ where: { id }, data });
  if (userId && config.auditEntity) {
    await prisma.auditLog.create({
      data: {
        userId,
        action: "UPDATE",
        entity: config.auditEntity,
        entityId: id,
      },
    });
  }
  return item;
}

export async function remove(config: CrudConfig, id: string, userId?: string) {
  await findOne(config, id);
  await delegate(config.model).delete({ where: { id } });
  if (userId && config.auditEntity) {
    await prisma.auditLog.create({
      data: {
        userId,
        action: "DELETE",
        entity: config.auditEntity,
        entityId: id,
      },
    });
  }
  return { success: true };
}

export const resourceConfigs: Record<string, CrudConfig> = {
  services: {
    model: "service",
    publicListFilter: { status: "PUBLISHED" },
    slugField: "slug",
    searchFields: ["title", "shortDesc"],
    auditEntity: "Service",
    hasSortOrder: true,
  },
  products: {
    model: "product",
    publicListFilter: { status: "PUBLISHED" },
    slugField: "slug",
    searchFields: ["name", "tagline", "overview"],
    auditEntity: "Product",
    hasSortOrder: true,
  },
  projects: {
    model: "project",
    publicListFilter: { status: "PUBLISHED" },
    slugField: "slug",
    searchFields: ["title", "overview", "clientName"],
    include: { industry: true },
    auditEntity: "Project",
    hasSortOrder: true,
  },
  technologies: {
    model: "technology",
    publicListFilter: { status: "PUBLISHED" },
    slugField: "slug",
    searchFields: ["name", "category"],
    auditEntity: "Technology",
    hasSortOrder: true,
  },
  industries: {
    model: "industry",
    publicListFilter: { status: "PUBLISHED" },
    slugField: "slug",
    searchFields: ["name", "description"],
    auditEntity: "Industry",
    hasSortOrder: true,
  },
  team: {
    model: "teamMember",
    publicListFilter: { status: "PUBLISHED" },
    searchFields: ["name", "role"],
    auditEntity: "TeamMember",
    hasSortOrder: true,
  },
  testimonials: {
    model: "testimonial",
    publicListFilter: { status: "PUBLISHED" },
    searchFields: ["name", "content", "company"],
    auditEntity: "Testimonial",
    hasSortOrder: true,
  },
  faqs: {
    model: "fAQ",
    publicListFilter: { status: "PUBLISHED" },
    searchFields: ["question", "answer"],
    auditEntity: "FAQ",
    hasSortOrder: true,
  },
  clients: {
    model: "client",
    searchFields: ["name", "industry"],
    auditEntity: "Client",
    hasSortOrder: true,
  },
  solutions: {
    model: "solution",
    publicListFilter: { status: "PUBLISHED" },
    slugField: "slug",
    searchFields: ["title", "description"],
    auditEntity: "Solution",
    hasSortOrder: true,
  },
  pricing: {
    model: "pricingPlan",
    publicListFilter: { status: "PUBLISHED" },
    slugField: "slug",
    searchFields: ["name", "description"],
    auditEntity: "PricingPlan",
    hasSortOrder: true,
  },
  seo: {
    model: "sEO",
    searchFields: ["pagePath", "title"],
    auditEntity: "SEO",
    hasSortOrder: false,
  },
  settings: {
    model: "setting",
    searchFields: ["key"],
    auditEntity: "Setting",
    hasSortOrder: false,
  },
  homepage: {
    model: "homepageSection",
    searchFields: ["key", "title"],
    auditEntity: "HomepageSection",
    hasSortOrder: true,
  },
  blogs: {
    model: "blog",
    publicListFilter: { status: "PUBLISHED" },
    slugField: "slug",
    searchFields: ["title", "excerpt"],
    include: {
      category: true,
      author: { select: { id: true, name: true, email: true } },
      tags: true,
    },
    auditEntity: "Blog",
    hasSortOrder: false,
  },
  categories: {
    model: "blogCategory",
    searchFields: ["name"],
    slugField: "slug",
    auditEntity: "BlogCategory",
    hasSortOrder: false,
  },
  jobs: {
    model: "job",
    publicListFilter: { isActive: true },
    slugField: "slug",
    searchFields: ["title", "department", "location"],
    auditEntity: "Job",
    hasSortOrder: false,
  },
  applications: {
    model: "application",
    include: { job: true },
    searchFields: ["name", "email", "phone"],
    auditEntity: "Application",
    hasSortOrder: false,
  },
  contacts: {
    model: "contact",
    searchFields: ["name", "email", "phone", "requirement"],
    auditEntity: "Contact",
    hasSortOrder: false,
  },
  newsletter: {
    model: "newsletter",
    searchFields: ["email"],
    auditEntity: "Newsletter",
    hasSortOrder: false,
  },
  media: {
    model: "media",
    searchFields: ["filename", "alt"],
    auditEntity: "Media",
    hasSortOrder: false,
  },
  users: {
    model: "user",
    include: { role: true },
    searchFields: ["name", "email"],
    omitFields: ["password", "refreshToken"],
    auditEntity: "User",
    hasSortOrder: false,
  },
  roles: {
    model: "role",
    include: { permissions: true },
    searchFields: ["name", "description"],
    auditEntity: "Role",
    hasSortOrder: false,
  },
  "audit-logs": {
    model: "auditLog",
    include: { user: { select: { id: true, name: true, email: true } } },
    searchFields: ["action", "entity"],
    auditEntity: "AuditLog",
    hasSortOrder: false,
  },
  partners: {
    model: "partner",
    searchFields: ["name"],
    auditEntity: "Partner",
    hasSortOrder: true,
  },
  statistics: {
    model: "statistic",
    searchFields: ["label"],
    auditEntity: "Statistic",
    hasSortOrder: true,
  },
  "process-steps": {
    model: "processStep",
    searchFields: ["title"],
    auditEntity: "ProcessStep",
    hasSortOrder: true,
  },
};
