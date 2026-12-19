import LegalLayout from "../components/LegalLayout.jsx";

const SECTIONS = [
  {
    id: "collect",
    title: "Personal Information We Collect",
    paragraphs: [
      "This Privacy Policy describes how your personal information is collected, used, stored, and shared when you visit or interact with the VEDACHAL website (the “Site”). It should be read alongside our Terms of Service.",
      "When you visit the Site, we may automatically collect certain technical information about your device and browsing activity—referred to as “Device Information”—including browser type, IP address, operating system, time zone, approximate location, and pages viewed.",
    ],
    bullets: [
      "Cookies: Small data files stored on your device to remember preferences and understand site usage.",
      "Log files: Server records noting IP address, browser type, referring/exit pages, and timestamps.",
      "Web beacons, pixels, and tags: Lightweight tools used to measure engagement and performance.",
    ],
  },
  {
    id: "provided",
    title: "Information You Provide to Us",
    paragraphs: [
      "When you contact us, submit an inquiry, request a service, or communicate with VEDACHAL, we may collect “User Information” voluntarily shared with us:",
    ],
    bullets: [
      "Name, email address, and phone number;",
      "Company or organization details and billing information where applicable;",
      "Inquiry contents, project requirements, and feedback you choose to send.",
    ],
  },
  {
    id: "usage",
    title: "How Do We Use Your Personal Information?",
    paragraphs: ["We use Personal Information strictly for legitimate operational purposes, including:"],
    bullets: [
      "Responding to inquiries, reservations, and service requests;",
      "Operating, maintaining, and improving the Site and guest experience;",
      "Processing invoices, payments, and order communications where applicable;",
      "Protecting against fraud, misuse, or technical security incidents; and",
      "Complying with legal obligations and enforcing our Terms of Service.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing Your Personal Information",
    paragraphs: [
      "We do not sell your personal information. We may share data selectively with trusted service providers—such as hosting platforms, analytics tools, and payment processors—only as needed to operate the Site or fulfill your requests, or where required by law.",
    ],
  },
  {
    id: "analytics",
    title: "Analytics and Similar Technologies",
    paragraphs: [
      "We may use analytics tools to understand aggregate browsing trends and improve site performance. You can control or disable cookies through your browser settings; disabling certain cookies may affect specific interactive features.",
    ],
  },
  {
    id: "marketing",
    title: "Marketing and Communications",
    paragraphs: [
      "If you opt in to updates or seasonal archive releases from VEDACHAL, we may send occasional communications. You can unsubscribe at any time using the link in the message or by contacting us directly.",
    ],
  },
  {
    id: "dnt",
    title: "Do Not Track",
    paragraphs: [
      "Because there is no uniform industry standard for browser Do Not Track signals, our Site does not currently alter its data collection practices automatically upon receiving such a signal.",
    ],
  },
  {
    id: "rights",
    title: "Your Rights",
    paragraphs: [
      "Depending on your jurisdiction, you may request access to, correction of, or deletion of personal information we hold about you, as well as object to or restrict certain processing activities.",
    ],
  },
  {
    id: "transfers",
    title: "International Data Transfers",
    paragraphs: [
      "Information collected through the Site may be processed or stored on secure cloud servers outside your home region. Where transfers occur, we take reasonable steps to safeguard personal data.",
    ],
  },
  {
    id: "retention",
    title: "Data Retention",
    paragraphs: [
      "We retain Personal Information only as long as necessary to fulfill the purposes described in this policy, resolve disputes, maintain records, or satisfy applicable legal obligations.",
    ],
  },
  {
    id: "security",
    title: "Data Security",
    paragraphs: [
      "We implement appropriate administrative, technical, and physical safeguards designed to protect Personal Information against unauthorized access, loss, or misuse. No online transmission is completely immune to risk, so please share sensitive data with discretion.",
    ],
  },
  {
    id: "children",
    title: "Children's Privacy",
    paragraphs: [
      "The Site is not directed at children under the age of majority, and we do not knowingly collect personal information from minors without appropriate parental or guardian consent.",
    ],
  },
  {
    id: "third-parties",
    title: "Third-Party Websites and Services",
    paragraphs: [
      "External links—including Instagram and partner references—operate under their own privacy policies. We encourage you to review the privacy notices of any third-party sites you visit.",
    ],
  },
  {
    id: "changes",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy periodically to reflect operational, technical, or regulatory changes. The updated version will always be published on this page with the revised effective date.",
    ],
  },
  {
    id: "contact",
    title: "Contact Us",
    paragraphs: [
      "For questions, data access requests, or privacy concerns, please contact VEDACHAL through the official channels published on foundre.in.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      eyebrowNum="DOC 03"
      eyebrowLabel="Privacy"
      title="Privacy"
      highlight="Policy"
      updated="Effective 2026 · VEDACHAL"
      intro="How VEDACHAL collects, uses, safeguards, and handles personal and device information when you explore our digital archive and services."
      sections={SECTIONS}
    />
  );
}
