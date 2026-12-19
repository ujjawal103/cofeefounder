import LegalLayout from "../components/LegalLayout.jsx";

const SECTIONS = [
  {
    id: "refunds",
    title: "Refunds",
    paragraphs: [
      "Because VEDACHAL offerings and bespoke services involve significant preparation time, perishable specialty ingredients, design work, and committed resources, refunds are handled according to the terms applicable to the specific order, experience, or project.",
      "If you are dissatisfied with a service or believe delivered items do not reasonably match the agreed scope, please reach out promptly with full details. Our team will review each request and work to resolve it through:",
    ],
    bullets: [
      "Corrections or revisions within the agreed project scope;",
      "Resolution of technical issues or defects attributable to VEDACHAL;",
      "Adjustments or replacements for deliverables where reasonably possible; or",
      "A refund, store credit, or alternative resolution where applicable under agreed terms.",
    ],
  },
  {
    id: "timeline",
    title: "Refund Timeline",
    paragraphs: [
      "Where a refund has been approved by VEDACHAL, we initiate processing within 5–7 business days. Additional time may be required for funds to appear in your bank account or original payment method depending on your card issuer, bank, or payment gateway.",
      "Approved refunds are generally credited back to the original payment method used during the transaction.",
    ],
  },
  {
    id: "how-to-request",
    title: "How to Request a Refund",
    paragraphs: [
      "To request a refund or raise an issue regarding an order or service, reach out via the contact details available on the VEDACHAL website. Please include:",
    ],
    bullets: [
      "Your full name or company name;",
      "Order ID, batch reference, or project reference number;",
      "Date of purchase or service engagement;",
      "A clear description of the issue, along with photographs where applicable.",
    ],
  },
  {
    id: "cancellations",
    title: "Cancellations",
    paragraphs: [
      "Orders or reservations may be cancelled before preparation, roasting, or committed project work has commenced. Once perishable items are prepared or bespoke work is underway, cancellation eligibility is evaluated based on committed resources and progress completed.",
    ],
  },
  {
    id: "changes",
    title: "Changes to Project Requirements",
    paragraphs: [
      "Requests that materially alter the agreed scope, quantities, or timelines after confirmation may affect pricing and delivery schedules. Any adjustments will be confirmed in writing before execution.",
    ],
  },
  {
    id: "non-refundable",
    title: "Non-Refundable Services and Expenses",
    paragraphs: [
      "Refunds are not normally available for work or items that have already been completed, opened, approved, delivered, or accepted, except where required by applicable law or expressly agreed in writing.",
    ],
    bullets: [
      "Third-party fees, platform charges, and payment gateway processing fees;",
      "Software licenses, subscriptions, domain registrations, or hosting costs;",
      "Opened or perishable roasted coffee lots, botanicals, and prepared food items;",
      "Custom development, research, or creative resources already committed on your behalf.",
    ],
  },
];

export default function RefundAndReturn() {
  return (
    <LegalLayout
      eyebrowNum="DOC 02"
      eyebrowLabel="Policy"
      title="Refund |"
      highlight="Cancellation Policy"
      updated="Effective 2026 · VEDACHAL"
      intro="Clear guidelines on refund eligibility, timelines, cancellations, and non-refundable costs across VEDACHAL services and offerings."
      sections={SECTIONS}
    />
  );
}
