import LegalLayout from "../components/LegalLayout.jsx";

const SECTIONS = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "This website (VEDACHAL) is operated by VEDACHAL. Throughout the site, the terms “we”, “us” and “our” refer to VEDACHAL. We offer this website, including all information, tools, and services available from this site to you, conditioned upon your acceptance of all terms, conditions, policies, and notices stated here.",
      "By visiting our site or using any service provided through it, you engage in our “Service” and agree to be bound by these Terms of Service. Any new features, tools, products, or services added to the site will also be subject to these Terms.",
      "Our website may be hosted on third-party cloud infrastructure and supported by trusted technology partners engaged by VEDACHAL.",
    ],
  },
  {
    id: "section-1",
    title: "Section 1 — Online Service Terms",
    paragraphs: [
      "You represent that you are at least the age of majority in your state or jurisdiction of residence, or that if you are a minor, you access and use the site only under the supervision of a parent or legal guardian.",
      "You may not use our website, services, or associated resources for any illegal, unauthorized, fraudulent, or malicious purpose, nor violate any applicable laws including intellectual property and data protection regulations.",
    ],
  },
  {
    id: "section-2",
    title: "Section 2 — General Conditions",
    paragraphs: [
      "We reserve the right to refuse service to anyone for any reason at any time. You understand that your content (excluding payment information) may be transferred unencrypted over various networks and adapted to conform to technical requirements.",
      "You agree not to reproduce, duplicate, copy, sell, resell, or exploit any portion of the Service or editorial archives without express written permission from VEDACHAL.",
    ],
  },
  {
    id: "section-3",
    title: "Section 3 — Accuracy, Completeness and Timeliness of Information",
    paragraphs: [
      "We make every effort to keep our ingredient archive, origin notes, and site details accurate. However, seasonal harvests, culinary preparations, and availability may change without prior notice. Material on this site is provided for general information and should not be relied upon as the sole basis for decisions.",
    ],
  },
  {
    id: "section-4",
    title: "Section 4 — Modifications to the Service",
    paragraphs: [
      "Offerings, menu items, ledger entries, and prices are subject to change without notice. We reserve the right to modify or discontinue any portion of the Service at any time without liability to you or any third party.",
    ],
  },
  {
    id: "section-5",
    title: "Section 5 — Services",
    paragraphs: [
      "Certain experiences, limited-batch offerings, and ingredient collections may be available exclusively in-store or in small batches. We reserve the right to limit quantities or availability by person, household, or region.",
    ],
  },
  {
    id: "section-6",
    title: "Section 6 — Accuracy of User and Account Information",
    paragraphs: [
      "When you submit an inquiry or place an order, you agree to provide current, complete, and accurate contact and billing details so we can fulfill requests and reach you if follow-up is needed.",
    ],
  },
  {
    id: "section-7",
    title: "Section 7 — Optional Third-Party Tools",
    paragraphs: [
      "We may provide access to third-party tools, integrations, or booking widgets over which we neither monitor nor have control. Your use of optional third-party tools is strictly at your own discretion and subject to their respective terms.",
    ],
  },
  {
    id: "section-8",
    title: "Section 8 — Third-Party Links",
    paragraphs: [
      "Links on this site—such as our social channels or external references—may direct you to third-party websites not affiliated with VEDACHAL. We are not responsible for examining or evaluating their content, policies, or practices.",
    ],
  },
  {
    id: "section-9",
    title: "Section 9 — User Comments, Feedback and Other Submissions",
    paragraphs: [
      "If you send creative ideas, feedback, tasting notes, or suggestions, you agree that we may edit, publish, or use them without restriction or obligation to compensate you, while keeping them free from unlawful or offensive material.",
    ],
  },
  {
    id: "section-10",
    title: "Section 10 — Personal Information",
    paragraphs: [
      "Your submission of personal information through the site is governed by our Privacy Policy. Please review our Privacy Policy page for complete details on how data is collected and protected.",
    ],
  },
  {
    id: "section-11",
    title: "Section 11 — Errors, Inaccuracies and Omissions",
    paragraphs: [
      "Occasionally there may be typographical errors or omissions relating to ingredient notes, pricing, or availability. We reserve the right to correct any errors and update information at any time without prior notice.",
    ],
  },
  {
    id: "section-12",
    title: "Section 12 — Prohibited Uses",
    paragraphs: ["In addition to other prohibitions in these Terms, you are prohibited from using the site to:"],
    bullets: [
      "Violate any local, national, or international law or regulation.",
      "Infringe upon our intellectual property or the rights of others.",
      "Transmit malicious code, scrape archival data aggressively, or disrupt site infrastructure.",
      "Collect or track personal information of other users without authorization.",
    ],
  },
  {
    id: "section-13",
    title: "Section 13 — Disclaimer of Warranties; Limitation of Liability",
    paragraphs: [
      "The Service and all materials delivered through it are provided “as is” and “as available” without warranties of any kind. To the fullest extent permitted by law, VEDACHAL shall not be liable for indirect, incidental, or consequential damages arising from your use of the site or Services.",
    ],
  },
  {
    id: "section-14",
    title: "Section 14 — Indemnification",
    paragraphs: [
      "You agree to indemnify and hold harmless VEDACHAL, its partners, affiliates, and team from any claim or demand made by a third party arising out of your breach of these Terms or violation of any law or third-party right.",
    ],
  },
  {
    id: "section-15",
    title: "Section 15 — Severability",
    paragraphs: [
      "If any provision of these Terms is determined to be unlawful or unenforceable, that provision shall remain enforceable to the fullest extent permitted by law, and the remaining provisions will continue in full force and effect.",
    ],
  },
  {
    id: "section-16",
    title: "Section 16 — Termination",
    paragraphs: [
      "These Terms remain effective unless terminated by either you or VEDACHAL. We may suspend or terminate access immediately if we suspect a breach of these Terms.",
    ],
  },
  {
    id: "section-17",
    title: "Section 17 — Entire Agreement",
    paragraphs: [
      "These Terms of Service and any related policies posted on this site constitute the entire agreement between you and VEDACHAL regarding your use of the Service.",
    ],
  },
  {
    id: "section-18",
    title: "Section 18 — Governing Law",
    paragraphs: [
      "These Terms of Service and any separate agreements shall be governed by and construed in accordance with the laws of India, with exclusive jurisdiction in the courts of Gurugram, Haryana.",
    ],
  },
  {
    id: "section-19",
    title: "Section 19 — Changes to Terms of Service",
    paragraphs: [
      "You may review the most current version of these Terms at any time on this page. Continued use of the site following posted updates constitutes acceptance of the revised Terms.",
    ],
  },
  {
    id: "section-20",
    title: "Section 20 — Contact Information",
    paragraphs: [
      "Questions about the Terms of Service should be sent through the official contact channels listed on foundre.in or in person at the VEDACHAL experience center.",
    ],
  },
];

export default function TermsAndServices() {
  return (
    <LegalLayout
      eyebrowNum="DOC 01"
      eyebrowLabel="Legal Archive"
      title="Terms of"
      highlight="Service"
      updated="Effective 2026 · VEDACHAL"
      intro="Please read these terms carefully before accessing or using the VEDACHAL website, ingredient archives, and related services."
      sections={SECTIONS}
    />
  );
}
