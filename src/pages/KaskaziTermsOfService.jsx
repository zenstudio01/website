import {
    AlertCircle,
    BadgeCheck,
    BriefcaseBusiness,
    ChevronDown,
    ChevronUp,
    ClipboardCheck,
    CreditCard,
    FileText,
    Handshake,
    LockKeyhole,
    Mail,
    MapPin,
    Scale,
    ShieldCheck,
    UserRound,
    Wallet,
    Printer,
    XCircle
} from "lucide-react";

import { useState } from "react";

import Layout from "../layouts/Layout";

// Replace these details with the approved legal
// information before publishing the application.
const EFFECTIVE_DATE = "To be confirmed";
const SUPPORT_EMAIL = "support@kaskazi.com";

const TERMS_SECTIONS = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    icon: FileText,
    content: [
      {
        heading: "Agreement to These Terms",
        text:
          "By creating an account, accessing, or using Kaskazi, " +
          "you agree to these Terms of Service and our Privacy " +
          "Policy. Please read them carefully before using the platform.",
      },
      {
        heading: "Eligibility",
        text:
          "You must be legally eligible to enter into agreements " +
          "and use the services offered through Kaskazi. You must " +
          "provide accurate information and comply with applicable laws.",
      },
      {
        heading: "Changes to These Terms",
        text:
          "We may update these Terms when our services, business " +
          "operations, or legal requirements change. Where required, " +
          "we will notify users of material changes and update the " +
          "effective date.",
      },
    ],
  },
  {
    id: "platform",
    title: "2. About the Kaskazi Platform",
    icon: BriefcaseBusiness,
    content: [
      {
        heading: "Our Services",
        text:
          "Kaskazi is a digital platform designed to connect " +
          "customers with skilled workers and service providers. " +
          "Customers can discover workers, request services, " +
          "create jobs, receive applications, and manage bookings.",
      },
      {
        heading: "Marketplace Role",
        text:
          "Unless expressly stated otherwise in a particular " +
          "service agreement, Kaskazi facilitates connections " +
          "and transactions between customers and independent " +
          "service providers. A worker's listing does not " +
          "automatically make that worker an employee of Kaskazi.",
      },
      {
        heading: "Service Availability",
        text:
          "The availability of workers, service categories, " +
          "locations, and platform features may vary. We may " +
          "temporarily restrict access for maintenance, " +
          "security, or operational reasons.",
      },
      {
        heading: "UNIT-Related Requests",
        text:
          "Some service requests may originate from an " +
          "authorized external property or project management " +
          "system, including UNIT. Such requests may be subject " +
          "to additional instructions or approved arrangements " +
          "communicated for the relevant job.",
      },
    ],
  },
  {
    id: "accounts",
    title: "3. User Accounts and Registration",
    icon: UserRound,
    content: [
      {
        heading: "Account Information",
        text:
          "Users must provide accurate registration details " +
          "and keep their contact information up to date. " +
          "False identities, impersonation, and misleading " +
          "information are prohibited.",
      },
      {
        heading: "Account Security",
        text:
          "You are responsible for safeguarding your login " +
          "credentials and activities performed through your " +
          "account. Notify support promptly if you suspect " +
          "unauthorized access.",
      },
      {
        heading: "Worker Verification",
        text:
          "Workers may be required to submit identification, " +
          "qualifications, certificates, portfolio information, " +
          "or other documents for review. Verification may be " +
          "required before certain jobs or platform features " +
          "become available.",
      },
      {
        heading: "Accuracy of Documents",
        text:
          "Workers must submit authentic documents and truthful " +
          "information. Fraudulent or misleading documents may " +
          "result in rejection, suspension, or account termination.",
      },
    ],
  },
  {
    id: "customers",
    title: "4. Customer Responsibilities",
    icon: ClipboardCheck,
    content: [
      {
        heading: "Accurate Job Descriptions",
        text:
          "Customers must provide clear and accurate details " +
          "about the requested service, including location, " +
          "scope of work, timing, and relevant site conditions.",
      },
      {
        heading: "Safe Working Conditions",
        text:
          "Customers should provide reasonable access to the " +
          "work location and disclose known hazards or special " +
          "requirements that may affect the service.",
      },
      {
        heading: "Booking and Payment",
        text:
          "Customers must follow the applicable booking and " +
          "payment process before work begins, including any " +
          "required advance funding or payment authorization.",
      },
      {
        heading: "Completion Confirmation",
        text:
          "Customers should review completed work promptly " +
          "and confirm completion when the agreed services " +
          "have been satisfactorily delivered. Genuine concerns " +
          "should be raised through the available dispute process.",
      },
      {
        heading: "Respectful Conduct",
        text:
          "Customers must treat workers respectfully and " +
          "must not engage in harassment, discrimination, " +
          "threats, or unlawful conduct.",
      },
    ],
  },
  {
    id: "workers",
    title: "5. Worker Responsibilities",
    icon: BadgeCheck,
    content: [
      {
        heading: "Professional Conduct",
        text:
          "Workers are expected to communicate professionally, " +
          "arrive as agreed, and perform accepted services " +
          "with reasonable care, skill, and diligence.",
      },
      {
        heading: "Qualifications and Safety",
        text:
          "Workers must only accept jobs they are competent " +
          "and legally permitted to perform. They must follow " +
          "applicable safety requirements and use suitable " +
          "equipment where necessary.",
      },
      {
        heading: "Job Acceptance",
        text:
          "By accepting a booking or job assignment, a worker " +
          "agrees to the accepted scope, price, schedule, and " +
          "other communicated job requirements.",
      },
      {
        heading: "Proof of Work",
        text:
          "Workers may be required to provide arrival " +
          "verification, QR-code confirmation, photographs, " +
          "progress updates, or other evidence relevant to " +
          "the agreed service.",
      },
      {
        heading: "No Misrepresentation",
        text:
          "Workers must not falsify attendance, job progress, " +
          "qualifications, completion records, or customer " +
          "communications.",
      },
    ],
  },
  {
    id: "booking",
    title: "6. Bookings and Job Management",
    icon: Handshake,
    content: [
      {
        heading: "Creating a Booking",
        text:
          "Customers may book an available worker directly " +
          "or publish a job for eligible workers to apply. " +
          "A request does not guarantee acceptance or availability.",
      },
      {
        heading: "Job Applications",
        text:
          "Workers may submit applications or quotations " +
          "where the platform permits. Customers may review " +
          "eligible applications before selecting a worker.",
      },
      {
        heading: "Job Details",
        text:
          "The accepted booking should identify the agreed " +
          "scope of work, service price, location, and " +
          "relevant scheduling information.",
      },
      {
        heading: "Changes to the Work",
        text:
          "Material changes to an accepted job, including " +
          "additional tasks or revised pricing, should be " +
          "agreed upon before the additional work is performed. " +
          "Any extra payment must follow the approved platform process.",
      },
      {
        heading: "Job Status Updates",
        text:
          "Customers and workers should keep job status " +
          "information accurate and use the available " +
          "communication channels for service-related updates.",
      },
    ],
  },
  {
    id: "verification",
    title: "7. Arrival and Work Verification",
    icon: MapPin,
    content: [
      {
        heading: "Arrival Verification",
        text:
          "For supported jobs, the worker may present a " +
          "job-specific QR code when arriving at the service " +
          "location. The customer scans the code to confirm " +
          "the worker's arrival.",
      },
      {
        heading: "Location and Attendance",
        text:
          "Where enabled and permitted, location information " +
          "may support worker discovery, arrival confirmation, " +
          "attendance, and job tracking. Relevant permissions " +
          "and privacy requirements apply.",
      },
      {
        heading: "Completion Evidence",
        text:
          "Workers may submit job completion details and " +
          "supporting evidence. Customers should verify that " +
          "the agreed work has been completed before approving it.",
      },
      {
        heading: "False Confirmation",
        text:
          "Users must not manipulate QR verification, " +
          "location records, attendance, or completion " +
          "evidence to obtain unauthorized payments or benefits.",
      },
    ],
  },
  {
    id: "payments",
    title: "8. Payments, Fees and Worker Earnings",
    icon: CreditCard,
    content: [
      {
        heading: "Payment Requirements",
        text:
          "Customers may be required to fund an accepted " +
          "booking before work begins. Available payment " +
          "methods, charges, and transaction instructions " +
          "will be presented through the platform.",
      },
      {
        heading: "Held Payments",
        text:
          "Where the platform offers a held-payment or " +
          "escrow-style arrangement, the applicable payment " +
          "provider, release conditions, and refund rules " +
          "will govern the transaction. Funds are not " +
          "released solely because a worker reports completion.",
      },
      {
        heading: "Completion and Release",
        text:
          "For supported bookings, customer confirmation " +
          "of satisfactory completion may authorize the " +
          "release of payment, subject to verification, " +
          "disputes, and applicable payment rules.",
      },
      {
        heading: "Platform Commission",
        text:
          "Kaskazi may deduct a disclosed service commission " +
          "from eligible completed transactions. The applicable " +
          "commission and worker earnings should be displayed " +
          "or otherwise communicated before the transaction " +
          "is accepted.",
      },
      {
        heading: "Worker Earnings",
        text:
          "Eligible worker earnings may be recorded in a " +
          "platform wallet or earnings account and made " +
          "available for withdrawal according to applicable " +
          "payout conditions and payment-provider requirements.",
      },
      {
        heading: "Third-Party Payments",
        text:
          "Payments and payouts may be processed by authorized " +
          "third-party providers. Users must not share their " +
          "M-PESA PIN, account password, or other secret " +
          "authentication information with Kaskazi personnel.",
      },
    ],
  },
  {
    id: "subscriptions",
    title: "9. Subscription Plans",
    icon: Wallet,
    content: [
      {
        heading: "Available Plans",
        text:
          "Kaskazi may offer subscription plans that provide " +
          "different benefits, including job application " +
          "limits, notifications, or enhanced visibility.",
      },
      {
        heading: "Plan Pricing",
        text:
          "Subscription prices, duration, eligibility, and " +
          "included benefits will be displayed before purchase.",
      },
      {
        heading: "Expiration",
        text:
          "Subscription benefits may end when the paid " +
          "subscription period expires. Users may need to " +
          "renew an expired plan to continue receiving " +
          "its benefits.",
      },
      {
        heading: "Renewals and Refunds",
        text:
          "Any automatic renewal arrangements, cancellation " +
          "options, and applicable refund conditions must " +
          "be disclosed at the time of purchase. Purchasing " +
          "a plan does not guarantee that a worker will " +
          "receive a particular number of jobs.",
      },
    ],
  },
  {
    id: "cancellations",
    title: "10. Cancellations and Refunds",
    icon: XCircle,
    content: [
      {
        heading: "Booking Cancellation",
        text:
          "Customers and workers should use the platform's " +
          "available cancellation process. Whether a " +
          "cancellation is permitted and whether any charges " +
          "apply may depend on the booking status and " +
          "disclosed cancellation conditions.",
      },
      {
        heading: "Refund Requests",
        text:
          "Refund requests may be reviewed based on the " +
          "payment status, work performed, supporting evidence, " +
          "and applicable consumer protection requirements.",
      },
      {
        heading: "Payment Processing Time",
        text:
          "Approved refunds may take additional time to " +
          "appear in the original payment account, depending " +
          "on the payment provider and transaction method.",
      },
      {
        heading: "Abuse of Cancellation",
        text:
          "Repeated fraudulent cancellations, false refund " +
          "claims, or deliberate misuse of the booking " +
          "system may lead to account restrictions.",
      },
    ],
  },
  {
    id: "disputes",
    title: "11. Complaints and Dispute Resolution",
    icon: Scale,
    content: [
      {
        heading: "Raising a Complaint",
        text:
          "Customers and workers may report concerns about " +
          "service quality, payment, conduct, attendance, " +
          "or completion through the available support " +
          "and dispute channels.",
      },
      {
        heading: "Supporting Evidence",
        text:
          "Users may be asked to provide relevant messages, " +
          "photographs, job records, payment references, " +
          "or other evidence needed to review a dispute.",
      },
      {
        heading: "Payment Review",
        text:
          "Where permitted by the applicable payment " +
          "arrangement, disputed funds may remain unreleased " +
          "while the matter is reviewed.",
      },
      {
        heading: "Fair Resolution",
        text:
          "Kaskazi may facilitate a review and take " +
          "appropriate platform-level action based on " +
          "the available evidence, applicable terms, " +
          "and relevant law.",
      },
      {
        heading: "Legal Rights",
        text:
          "Nothing in these Terms is intended to remove " +
          "consumer or other legal rights that cannot " +
          "lawfully be excluded.",
      },
    ],
  },
  {
    id: "conduct",
    title: "12. Prohibited Activities",
    icon: AlertCircle,
    content: [
      {
        heading: "Fraud and Misrepresentation",
        text:
          "Users must not create fraudulent accounts, " +
          "submit false documents, manipulate transactions, " +
          "or misrepresent the status of a job.",
      },
      {
        heading: "Harassment and Unsafe Conduct",
        text:
          "Threats, harassment, discriminatory conduct, " +
          "violence, and activities that place others " +
          "at unreasonable risk are prohibited.",
      },
      {
        heading: "Unauthorized System Access",
        text:
          "Users must not attempt to bypass security " +
          "controls, interfere with platform operations, " +
          "or access another user's information without " +
          "authorization.",
      },
      {
        heading: "Payment Manipulation",
        text:
          "Users must not exploit payment processes, " +
          "submit false payment confirmations, or attempt " +
          "to obtain unauthorized payouts or refunds.",
      },
    ],
  },
  {
    id: "suspension",
    title: "13. Account Suspension and Termination",
    icon: LockKeyhole,
    content: [
      {
        heading: "Account Restrictions",
        text:
          "Kaskazi may restrict, suspend, or terminate " +
          "accounts where reasonably necessary to address " +
          "fraud, serious misconduct, security concerns, " +
          "or violations of these Terms.",
      },
      {
        heading: "Verification Review",
        text:
          "Worker access to certain features may be " +
          "restricted while required identity or " +
          "qualification checks remain incomplete.",
      },
      {
        heading: "Outstanding Transactions",
        text:
          "Account closure does not automatically cancel " +
          "lawful outstanding obligations, active disputes, " +
          "or payment records that must be retained.",
      },
      {
        heading: "Requesting Assistance",
        text:
          "Users may contact support to ask about " +
          "account restrictions or request a review " +
          "where an appropriate review process is available.",
      },
    ],
  },
  {
    id: "liability",
    title: "14. Service Risks and Liability",
    icon: ShieldCheck,
    content: [
      {
        heading: "Independent Service Providers",
        text:
          "Workers may operate independently of Kaskazi. " +
          "Customers should review relevant qualifications, " +
          "service details, and safety considerations " +
          "before confirming a booking.",
      },
      {
        heading: "Platform Availability",
        text:
          "We aim to provide a reliable service but cannot " +
          "guarantee uninterrupted availability or that " +
          "every job request will receive a suitable application.",
      },
      {
        heading: "Responsibility for Work",
        text:
          "Responsibility for performing a service, " +
          "providing accurate information, and complying " +
          "with applicable safety and professional standards " +
          "rests with the relevant parties, subject to " +
          "applicable law and any express commitments.",
      },
      {
        heading: "Statutory Protections",
        text:
          "Nothing in these Terms excludes or limits " +
          "liability or rights where doing so would be " +
          "prohibited by applicable law.",
      },
    ],
  },
  {
    id: "privacy",
    title: "15. Privacy and Personal Information",
    icon: ShieldCheck,
    content: [
      {
        heading: "Privacy Policy",
        text:
          "Our Privacy Policy explains how personal " +
          "information may be collected, used, stored, " +
          "shared, and protected when you use Kaskazi.",
      },
      {
        heading: "Location and Camera Access",
        text:
          "Certain features may require location, camera, " +
          "or notification permissions. You can manage " +
          "these permissions through your device settings, " +
          "although some features may be limited.",
      },
      {
        heading: "Personal Information",
        text:
          "Users should only share information necessary " +
          "for legitimate bookings and must respect " +
          "the privacy of other customers and workers.",
      },
    ],
  },
  {
    id: "law",
    title: "16. Applicable Law and Updates",
    icon: Scale,
    content: [
      {
        heading: "Applicable Law",
        text:
          "These Terms are intended to operate in accordance " +
          "with applicable laws of Kenya, including relevant " +
          "consumer protection, data protection, and " +
          "electronic transaction requirements.",
      },
      {
        heading: "Regulatory Requirements",
        text:
          "Users remain responsible for complying with " +
          "laws and professional requirements relevant " +
          "to the services they provide or request.",
      },
      {
        heading: "Updates to the Service",
        text:
          "Kaskazi may introduce improvements, security " +
          "updates, or changes to existing features. " +
          "Material changes affecting users' rights " +
          "or obligations will be communicated where required.",
      },
    ],
  },
];

const TERMS_SUMMARY = [
  {
    icon: Handshake,
    title: "Fair bookings",
    text: "Customers and workers should agree on the job details.",
  },
  {
    icon: BadgeCheck,
    title: "Verified professionals",
    text: "Workers may undergo identity and qualification checks.",
  },
  {
    icon: CreditCard,
    title: "Transparent payments",
    text: "Applicable prices, fees, and payment conditions matter.",
  },
  {
    icon: ShieldCheck,
    title: "Safety and trust",
    text: "Respectful conduct and genuine job records are required.",
  },
];

export default function KaskaziTermsOfService() {
  const [expanded, setExpanded] = useState(TERMS_SECTIONS.map(({ id }) => id));
  const allExpanded = expanded.length === TERMS_SECTIONS.length;
  const toggle = (id) => setExpanded((current) => current.includes(id)
    ? current.filter((value) => value !== id) : [...current, id]);

  return (
    <Layout>
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-emerald-950 text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex items-center gap-3 text-emerald-200 font-semibold">
            <ShieldCheck size={28} aria-hidden="true" /> Kaskazi
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Terms of Service</h1>
          <p className="mt-3 text-lg text-emerald-100">Building trust through clear agreements.</p>
          <p className="mt-5 text-sm text-emerald-200">Effective date: {EFFECTIVE_DATE}</p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <section className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
          <h2 className="flex items-center gap-2 font-bold text-emerald-950"><Handshake size={20} aria-hidden="true" /> Clear terms. Better experiences.</h2>
          <p className="mt-3 leading-7 text-slate-700">These Terms explain the rules and responsibilities that apply when customers and skilled workers use Kaskazi to connect, book services, manage jobs, and process payments.</p>
        </section>
        <section className="my-8">
          <h2 className="mb-4 text-xl font-bold text-emerald-950">Your Agreement at a Glance</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TERMS_SUMMARY.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <Icon className="mb-3 text-emerald-700" size={24} aria-hidden="true" />
                <h3 className="font-semibold text-emerald-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>
        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] print:block">
          <nav aria-label="Terms of service contents" className="rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-6 print:hidden">
            <h2 className="mb-4 font-bold text-emerald-950">Contents</h2>
            <ul className="space-y-3">
              {TERMS_SECTIONS.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`} onClick={() => setExpanded((current) => current.includes(id) ? current : [...current, id])} className="block text-sm text-slate-600 hover:text-emerald-800 hover:underline">{title}</a></li>
              ))}
              <li><a href="/kaskazi/privacy-policy" className="text-sm text-emerald-800 hover:underline">Privacy Policy</a></li>
              <li><a href="#terms-contact" className="text-sm text-slate-600 hover:underline">Contact support</a></li>
            </ul>
          </nav>
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-emerald-950">Full Terms of Service</h2>
              <div className="flex gap-3 print:hidden">
                <button type="button" onClick={() => setExpanded(allExpanded ? [] : TERMS_SECTIONS.map(({ id }) => id))} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-emerald-800">{allExpanded ? "Collapse all" : "Expand all"}</button>
                <button type="button" onClick={() => window.print()} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-emerald-800"><Printer size={16} aria-hidden="true" /> Print</button>
              </div>
            </div>
            {TERMS_SECTIONS.map(({ id, title, icon: Icon, content }) => {
              const isOpen = expanded.includes(id);
              return (
                <section key={id} id={id} className="mb-4 scroll-mt-6 rounded-2xl border border-slate-200 bg-white">
                  <h3>
                    <button type="button" aria-expanded={isOpen} aria-controls={`terms-${id}`} onClick={() => toggle(id)} className="flex w-full items-center gap-3 p-5 text-left font-bold text-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600">
                      <span className="rounded-xl bg-emerald-50 p-3 text-emerald-700"><Icon size={21} aria-hidden="true" /></span>
                      <span className="flex-1">{title}</span>
                      {isOpen ? <ChevronUp size={20} aria-hidden="true" className="print:hidden" /> : <ChevronDown size={20} aria-hidden="true" className="print:hidden" />}
                    </button>
                  </h3>
                  <div id={`terms-${id}`} className={`${isOpen ? "block" : "hidden"} divide-y divide-slate-100 px-5 pb-5 print:block`}>
                    {content.map(({ heading, text }) => (
                      <div key={heading} className="py-4 first:pt-0 last:pb-0">
                        <h4 className="mb-2 font-semibold text-emerald-950">{heading}</h4>
                        <p className="text-sm leading-7 text-slate-600 sm:text-base">{text}</p>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
            <aside className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 print:bg-white">
              <h2 className="flex items-center gap-2 font-bold text-amber-900"><AlertCircle size={20} aria-hidden="true" /> Important Notice</h2>
              <p className="mt-2 text-sm leading-6 text-amber-900">Before accepting a job or making a payment, review the service details, applicable charges, cancellation conditions, and payment requirements.</p>
            </aside>
            <section id="terms-contact" className="mt-8 scroll-mt-6 rounded-2xl bg-emerald-950 p-6 text-white print:border print:bg-white print:text-black">
              <h2 className="flex items-center gap-3 text-xl font-bold"><Mail size={24} aria-hidden="true" /> Questions about our Terms?</h2>
              <p className="mt-3 leading-7 text-emerald-100 print:text-black">Contact our support team if you need clarification about your rights, responsibilities, or account.</p>
              <p className="mt-4">Email: <a className="break-all font-semibold underline underline-offset-4" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
            </section>
          </div>
        </div>
      </div>
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        <p className="font-bold text-emerald-950">Kaskazi</p>
        <p className="mt-1">Connecting clients with skilled workers</p>
      </footer>
    </main>

    </Layout>
  );
}