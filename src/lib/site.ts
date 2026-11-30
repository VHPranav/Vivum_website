// Site-wide settings. Contact routes follow master brief §11: set public contact details only after they have been verified.

/** Review build: allows explicit form previews without delivery and prevents search indexing. */
export const reviewMode = process.env.NEXT_PUBLIC_REVIEW_MODE !== "off";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vivumgroup.com"; // domain to be confirmed

export type RouteId = "general" | "wellbeing" | "education" | "workforce" | "consulting" | "ayushLondon" | "ayushMontenegro";

export const contactRoutes: Record<RouteId, { team: string; conversion: string }> = {
  general: { team: "VIVUM Group", conversion: "General enquiry" },
  wellbeing: { team: "Longevity & Wellbeing", conversion: "Programme enquiry" },
  education: { team: "International Education", conversion: "Student guidance request" },
  workforce: { team: "International Workforce Solutions", conversion: "Employer quotation" },
  consulting: { team: "Business Transformation & Executive Advisory", conversion: "Consultation request" },
  ayushLondon: { team: "AYUSH London", conversion: "Clinic booking / enquiry" },
  ayushMontenegro: { team: "AYUSH Montenegro", conversion: "Clinic booking / enquiry" },
};

/** Set only after VIVUM verifies the number, in international format. */
const configuredWhatsApp = process.env.VERIFIED_WHATSAPP_NUMBER?.trim();
export const whatsappNumber = configuredWhatsApp && /^\+[1-9]\d{7,14}$/.test(configuredWhatsApp) ? configuredWhatsApp : null;

export const legalName = "VIVUM Group d.o.o.";

export function displayEmail(id: RouteId): string | null {
  const email = process.env[`VERIFIED_CONTACT_EMAIL_${id.toUpperCase()}`]?.trim();
  return email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}
