import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";

export async function GET() {
  try {
    let types = await prisma.customProjectType.findMany({
      orderBy: { sortOrder: "asc" },
    });

    let modules = await prisma.projectModule.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });

    // Fallback static data if DB table has not been seeded yet
    if (types.length === 0) {
      types = [
        { id: "pt-1", slug: "business-website", name: "Business Website", description: "Responsive marketing website for your brand", basePrice: 4999, baseDays: 5, icon: "Globe", sortOrder: 1, createdAt: new Date() },
        { id: "pt-2", slug: "ecommerce-website", name: "E-commerce Website", description: "Online store with product catalog & checkout", basePrice: 14999, baseDays: 10, icon: "ShoppingBag", sortOrder: 2, createdAt: new Date() },
        { id: "pt-3", slug: "gym-management", name: "Gym Management Software", description: "Membership, attendance & billing platform", basePrice: 7999, baseDays: 7, icon: "Dumbbell", sortOrder: 3, createdAt: new Date() },
        { id: "pt-4", slug: "hospital-clinic", name: "Hospital / Clinic Management", description: "Appointments & medical records management", basePrice: 9999, baseDays: 10, icon: "HeartPulse", sortOrder: 4, createdAt: new Date() },
        { id: "pt-5", slug: "restaurant-management", name: "Restaurant Management", description: "Digital menu & online ordering platform", basePrice: 7999, baseDays: 7, icon: "UtensilsCrossed", sortOrder: 5, createdAt: new Date() },
        { id: "pt-6", slug: "school-management", name: "School / College Management", description: "Admissions, fees & parent portal", basePrice: 14999, baseDays: 14, icon: "GraduationCap", sortOrder: 6, createdAt: new Date() },
        { id: "pt-7", slug: "erp-crm", name: "ERP / CRM Platform", description: "Enterprise operations & workflow automation", basePrice: 19999, baseDays: 14, icon: "LayoutDashboard", sortOrder: 7, createdAt: new Date() },
        { id: "pt-8", slug: "mobile-app", name: "Mobile Application", description: "Android & iOS mobile app for business growth", basePrice: 24999, baseDays: 21, icon: "Smartphone", sortOrder: 8, createdAt: new Date() },
        { id: "pt-9", slug: "custom-web-app", name: "Custom Web Application", description: "Purpose-built web application tailored to your workflow", basePrice: 14999, baseDays: 14, icon: "Code2", sortOrder: 9, createdAt: new Date() },
        { id: "pt-10", slug: "saas-platform", name: "SaaS Platform", description: "Multi-tenant platform with subscription billing", basePrice: 29999, baseDays: 28, icon: "Layers", sortOrder: 10, createdAt: new Date() },
        { id: "pt-11", slug: "other-custom", name: "Other Custom Project", description: "Custom digital project for unique needs", basePrice: 9999, baseDays: 7, icon: "Wrench", sortOrder: 11, createdAt: new Date() },
      ];
    }

    if (modules.length === 0) {
      const defaultMods = [
        { name: "Login & Session Management", category: "Authentication", description: "Secure user login with session handling", price: 1499, estDays: 1, isPopular: true },
        { name: "User Registration & Signup", category: "Authentication", description: "Customer registration form with email validation", price: 1499, estDays: 1 },
        { name: "Role-Based Access Control (RBAC)", category: "Authentication", description: "Admin, Manager, and Staff permission levels", price: 2999, estDays: 2, isPopular: true },
        { name: "Executive Admin Dashboard", category: "Business", description: "Real-time statistics cards, charts, and metrics", price: 4999, estDays: 3, isPopular: true },
        { name: "User & Customer Management", category: "Business", description: "Filterable user directory with profiles and search", price: 2999, estDays: 2 },
        { name: "Appointment & Booking System", category: "Business", description: "Time slot booking with calendar views", price: 3999, estDays: 3, isPopular: true },
        { name: "Attendance Tracking System", category: "Business", description: "Check-in terminal and daily attendance logs", price: 2999, estDays: 2 },
        { name: "Payment Gateway Integration", category: "Payment", description: "Razorpay / UPI / Stripe checkout integration", price: 3999, estDays: 2, isPopular: true },
        { name: "Subscription & Recurring Billing", category: "Payment", description: "Automated monthly/annual plan renewals", price: 4999, estDays: 3 },
        { name: "Automated Email Notifications", category: "Communication", description: "Transactional email alerts for bookings and invoices", price: 1499, estDays: 1 },
        { name: "WhatsApp API Integration", category: "Communication", description: "Instant WhatsApp messaging & receipt delivery", price: 2999, estDays: 2, isPopular: true },
        { name: "AI Customer Support Chatbot", category: "Advanced", description: "24/7 intelligent AI chatbot for FAQs and leads", price: 7999, estDays: 4, isPopular: true },
        { name: "REST API & Webhook Suite", category: "Advanced", description: "Documented API endpoints for external integrations", price: 3999, estDays: 2 },
      ];
      modules = defaultMods.map((m, i) => ({
        id: `mod-${i + 1}`,
        name: m.name,
        category: m.category,
        description: m.description,
        price: m.price,
        estDays: m.estDays,
        isPopular: Boolean(m.isPopular),
        icon: null,
        isActive: true,
        sortOrder: i + 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      }));
    }

    // Group modules by category
    const categories: Record<string, typeof modules> = {};
    modules.forEach((mod) => {
      if (!categories[mod.category]) categories[mod.category] = [];
      categories[mod.category].push(mod);
    });

    return json({
      success: true,
      data: {
        projectTypes: types,
        modules,
        categories,
      },
    });
  } catch (e: any) {
    return error(e.message || "Failed to fetch builder options", 500);
  }
}
