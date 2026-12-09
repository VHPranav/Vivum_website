// Source: VIVUM_Problems_We_Solve_EN.docx, "Which solution fits your problem?". Offer wording pending VIVUM approval.
// `interest` values must match the options of the consulting enquiry form (offer ids or category ids).
export const consultingMatcher = {
  title: "Which solution fits your problem?",
  problemLabel: "If your problem is",
  offerLabel: "Choose",
  rows: [
    { problem: "Work falls between teams; no one owns the result", offer: "Business Process Management (BPM)", group: "Training", interest: "process" },
    { problem: "Projects run late, over budget or without clear roles", offer: "Project Management in Practice", group: "Training", interest: "project-management-in-practice" },
    { problem: "Customers drop out or complain, and you do not know where", offer: "Customer Journey Mapping", group: "Training", interest: "organisation" },
    { problem: "You need a new solution and want to test it before investing", offer: "Design Thinking", group: "Training", interest: "organisation" },
    { problem: "The same problems keep coming back", offer: "Problem Solving", group: "Training", interest: "organisation" },
    { problem: "Improvement depends on a few people and gains fade", offer: "KAIZEN: Continuous Improvement", group: "Training", interest: "process" },
    { problem: "Problems are spotted too late; meetings end without decisions", offer: "Visual Management", group: "Training", interest: "process" },
    { problem: "Costs grow faster than revenue and you do not know where to start", offer: "Business Process Scan and Growth Recommendations", group: "Consulting", interest: "business-process-scan" },
    { problem: "One key process is slow, costly or error-prone", offer: "Process Improvement (DMAIC)", group: "Consulting", interest: "process" },
    { problem: "Too many ideas, unclear direction, plans not delivered", offer: "Strategy and Strategic Planning", group: "Consulting", interest: "strategy" },
    { problem: "Goals do not reach teams; results and accountability are unclear", offer: "Performance Management System", group: "Consulting", interest: "performance-management-system" },
    { problem: "You want AI, but have no priorities, rules or proof of value", offer: "Responsible Use of AI", group: "AI", interest: "ai" },
    { problem: "A regulated company needs Board-level AI and compliance leadership", offer: "Fractional Chief AI & Transformation Officer", group: "AI", interest: "fractional-ai-transformation-officer" },
  ],
} as const;
