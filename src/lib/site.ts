// Site-wide settings. Contact routes follow master brief §11: set public contact details only after they have been verified.

/** The current main deployment is shared staging. Set review mode off for the approved public launch. */
export const reviewMode = process.env.NEXT_PUBLIC_REVIEW_MODE !== "off";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.vivumgroup.me"; // production domain (www is canonical)

export type RouteId = "general" | "wellbeing" | "education" | "workforce" | "consulting" | "ayushLondon" | "ayushMontenegro" | "euProjects" | "marketing" | "dataProtection";

export const contactRoutes: Record<RouteId, { team: string; conversion: string }> = {
  general: { team: "VIVUM Group", conversion: "General enquiry" },
  wellbeing: { team: "Longevity & Wellbeing", conversion: "Programme enquiry" },
  education: { team: "International Education", conversion: "Student guidance request" },
  workforce: { team: "International Workforce Solutions", conversion: "Employer staffing request" },
  consulting: { team: "Business Transformation & Executive Advisory", conversion: "Consultation request" },
  ayushLondon: { team: "AYUSH London", conversion: "Appointment request" },
  ayushMontenegro: { team: "AYUSH Podgorica", conversion: "Appointment request" },
  euProjects: { team: "EU Projects & Funding", conversion: "EU project enquiry" },
  marketing: { team: "Marketing, Communications & Digital Solutions", conversion: "Marketing enquiry" },
  dataProtection: { team: "Personal Data Protection (GDPR)", conversion: "Data protection enquiry" },
};

/** Set only after VIVUM verifies the number, in international format. */
const configuredWhatsApp = process.env.VERIFIED_WHATSAPP_NUMBER?.trim();
export const whatsappNumber = configuredWhatsApp && /^\+[1-9]\d{7,14}$/.test(configuredWhatsApp) ? configuredWhatsApp : null;

export const legalName = "VIVUM Group d.o.o.";

// Public interim contact from Sandra. Delivery inboxes and WhatsApp use separate settings.
export const interimContact = {
  phone: "+382 69 567 200",
  phoneHref: "tel:+38269567200",
  email: "sandrakordic8@gmail.com",
};

export function displayEmail(id: RouteId, fallbackEmail: string = interimContact.email): string | null {
  const email = process.env[`VERIFIED_CONTACT_EMAIL_${id.toUpperCase()}`]?.trim();
  return email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : id === "general" ? fallbackEmail : null;
}
