import {
  Bell,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Database,
  Eye,
  LockKeyhole,
  Mail,
  MapPin,
  Share2,
  ShieldCheck,
  Trash2,
  Printer,
  UserRound,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

import Layout from "../layouts/Layout";

const PRIVACY_SECTIONS = [
  {
    id: "information",
    title: "1. Information We Collect",
    icon: Database,
    content: [
      {
        heading: "Account Information",
        text: "We may collect your name, phone number, email address, profile photo, and other details you provide when creating or updating your Kaskazi account.",
      },
      {
        heading: "Booking Information",
        text: "We collect information about service requests, bookings, job applications, service providers, booking status, and relevant communications needed to operate the platform.",
      },
      {
        heading: "Location Information",
        text: "If you grant location permission, Kaskazi may use your location to help connect clients with nearby workers and support location-based booking or tracking features. You can manage location permissions in your device settings.",
      },
      {
        heading: "Payment Information",
        text: "We may process payment status, transaction references, amounts, and related records. Payments handled by third-party providers may also be subject to their privacy policies. We do not ask you to share your M-PESA PIN with us.",
      },
      {
        heading: "Device and Usage Information",
        text: "We may collect technical information such as device type, app activity, crash information, and notification tokens where necessary to maintain, secure, and improve the service.",
      },
    ],
  },
  {
    id: "usage",
    title: "2. How We Use Your Information",
    icon: Eye,
    content: [
      {
        heading: "Providing Our Services",
        text: "To create accounts, connect clients and skilled workers, process bookings, manage applications, support payments, and provide relevant app features.",
      },
      {
        heading: "Communication",
        text: "To send booking updates, account alerts, payment notifications, customer support responses, and other service-related messages.",
      },
      {
        heading: "Safety and Improvement",
        text: "To help detect suspicious activity, resolve disputes, protect accounts, troubleshoot technical issues, and improve the reliability of Kaskazi.",
      },
      {
        heading: "Legal Obligations",
        text: "To comply with applicable laws, respond to lawful requests, and protect the rights and safety of users and the platform.",
      },
    ],
  },
  {
    id: "sharing",
    title: "3. How We Share Information",
    icon: Share2,
    content: [
      {
        heading: "Clients and Workers",
        text: "Relevant profile, contact, service, and booking details may be shared between clients and workers when needed to arrange and complete a service.",
      },
      {
        heading: "Service Providers",
        text: "We may share necessary information with providers that help us operate Kaskazi, such as hosting, payment processing, communications, and technical support providers.",
      },
      {
        heading: "Legal and Safety Requirements",
        text: "Information may be disclosed where required by law or where reasonably necessary to investigate fraud, address security incidents, or protect users' rights and safety.",
      },
      {
        heading: "No Sale of Personal Information",
        text: "We do not sell personal information as part of our ordinary business operations. We limit access and sharing to legitimate service, safety, and legal needs.",
      },
    ],
  },
  {
    id: "security",
    title: "4. Data Security and Retention",
    icon: LockKeyhole,
    content: [
      {
        heading: "Protecting Your Data",
        text: "We use appropriate technical and organizational safeguards intended to protect information against unauthorized access, loss, misuse, or disclosure. However, no internet-based system can be guaranteed to be completely secure.",
      },
      {
        heading: "How Long We Keep Data",
        text: "We retain information for as long as reasonably necessary to provide our services, maintain records, resolve disputes, enforce our terms, and meet applicable legal obligations.",
      },
      {
        heading: "Your Responsibility",
        text: "Keep your password private, secure your device, and contact us if you suspect unauthorized access to your account. Never share your M-PESA PIN or password with anyone.",
      },
    ],
  },
  {
    id: "permissions",
    title: "5. Location and App Permissions",
    icon: MapPin,
    content: [
      {
        heading: "Location Access",
        text: "Location permission may be used for nearby worker discovery or booking-related tracking features, depending on the features you use. You can disable location access through your device settings, although some features may then be limited.",
      },
      {
        heading: "Notifications",
        text: "If enabled, push notifications may be used to send booking updates, account alerts, and other relevant information. You can manage notification permissions in your device settings.",
      },
      {
        heading: "Camera and Photos",
        text: "If the app requests camera or photo-library access, it may be used for profile photos or other features that require image uploads. You can manage these permissions through your device settings.",
      },
    ],
  },
  {
    id: "payments",
    title: "6. Payments and Third Parties",
    icon: CreditCard,
    content: [
      {
        heading: "Payment Processing",
        text: "Payments may be handled through supported third-party payment services. Transaction processing and the information collected by those services are also governed by their applicable terms and privacy policies.",
      },
      {
        heading: "External Services",
        text: "Kaskazi may rely on external services for maps, hosting, notifications, and payment processing. Those providers may process information as needed to deliver their services.",
      },
      {
        heading: "Third-Party Links",
        text: "Links to external websites or services may have separate privacy practices. Review their privacy policies before providing personal information.",
      },
    ],
  },
  {
    id: "rights",
    title: "7. Your Privacy Rights",
    icon: UserRound,
    content: [
      {
        heading: "Access and Correction",
        text: "You may request access to your personal information or ask us to correct inaccurate or incomplete details, subject to applicable law.",
      },
      {
        heading: "Deletion Requests",
        text: "You may request deletion of your account or personal information by contacting our support team. Some information may need to be retained where the law requires it or where it is necessary to resolve disputes and protect legitimate interests.",
      },
      {
        heading: "Permissions and Choices",
        text: "You can manage device permissions and available communication preferences. Disabling certain permissions may affect related features.",
      },
      {
        heading: "Kenyan Data Protection Law",
        text: "Where applicable, your information is handled in accordance with Kenya's Data Protection Act, 2019, and other applicable data protection requirements.",
      },
    ],
  },
  {
    id: "children",
    title: "8. Children's Privacy",
    icon: ShieldCheck,
    content: [
      {
        heading: "Use by Minors",
        text: "Kaskazi is intended for users who are legally eligible to use the relevant services. We do not knowingly collect children's personal information in violation of applicable law. If you believe a child has provided personal information improperly, contact us so we can review the matter.",
      },
    ],
  },
  {
    id: "changes",
    title: "9. Changes to This Policy",
    icon: Bell,
    content: [
      {
        heading: "Policy Updates",
        text: "We may update this Privacy Policy as Kaskazi's features, services, or legal obligations change. When updates are made, we will revise the effective date and provide notice through the app or another appropriate channel where required.",
      },
    ],
  },
];

const SUMMARY = [
  { icon: UserRound, title: "You stay in control", text: "Manage your profile and device permissions." },
  { icon: LockKeyhole, title: "We protect your information", text: "We use safeguards designed to protect your data." },
  { icon: Share2, title: "Sharing is limited", text: "Relevant details are shared when needed to deliver services." },
  { icon: Trash2, title: "You can request deletion", text: "Contact support to request account or data deletion." },
];

export default function KaskaziPrivacyPolicy() {
  const [expanded, setExpanded] = useState(PRIVACY_SECTIONS.map(({ id }) => id));
  const allExpanded = expanded.length === PRIVACY_SECTIONS.length;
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
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-lg text-emerald-100">Your privacy matters to us.</p>
          <p className="mt-5 text-sm text-emerald-200">Effective date: <time dateTime="2026-10-13">October 13, 2026</time></p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <section className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
          <h2 className="flex items-center gap-2 font-bold text-emerald-950"><LockKeyhole size={20} aria-hidden="true" /> Your information. Your trust.</h2>
          <p className="mt-3 leading-7 text-slate-700">This policy explains how Kaskazi may collect, use, store, and share your information when you use our platform.</p>
        </section>
        <section className="my-8">
          <h2 className="mb-4 text-xl font-bold text-emerald-950">Your Privacy at a Glance</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SUMMARY.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <Icon className="mb-3 text-emerald-700" size={24} aria-hidden="true" />
                <h3 className="font-semibold text-emerald-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>
        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] print:block">
          <nav aria-label="Privacy policy contents" className="rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-6 print:hidden">
            <h2 className="mb-4 font-bold text-emerald-950">Contents</h2>
            <ul className="space-y-3">
              {PRIVACY_SECTIONS.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`} onClick={() => setExpanded((current) => current.includes(id) ? current : [...current, id])} className="block text-sm text-slate-600 hover:text-emerald-800 hover:underline">{title}</a></li>
              ))}
              <li><a href="#privacy-contact" className="text-sm text-slate-600 hover:underline">Contact support</a></li>
            </ul>
          </nav>
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-emerald-950">Full Privacy Policy</h2>
              <div className="flex gap-3 print:hidden">
                <button type="button" onClick={() => setExpanded(allExpanded ? [] : PRIVACY_SECTIONS.map(({ id }) => id))} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-emerald-800">{allExpanded ? "Collapse all" : "Expand all"}</button>
                <button type="button" onClick={() => window.print()} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-emerald-800"><Printer size={16} aria-hidden="true" /> Print</button>
              </div>
            </div>
            {PRIVACY_SECTIONS.map(({ id, title, icon: Icon, content }) => {
              const isOpen = expanded.includes(id);
              return (
                <section key={id} id={id} className="mb-4 scroll-mt-6 rounded-2xl border border-slate-200 bg-white">
                  <h3>
                    <button type="button" aria-expanded={isOpen} aria-controls={`policy-${id}`} onClick={() => toggle(id)} className="flex w-full items-center gap-3 p-5 text-left font-bold text-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600">
                      <span className="rounded-xl bg-emerald-50 p-3 text-emerald-700"><Icon size={21} aria-hidden="true" /></span>
                      <span className="flex-1">{title}</span>
                      {isOpen ? <ChevronUp size={20} aria-hidden="true" className="print:hidden" /> : <ChevronDown size={20} aria-hidden="true" className="print:hidden" />}
                    </button>
                  </h3>
                  <div id={`policy-${id}`} className={`${isOpen ? "block" : "hidden"} divide-y divide-slate-100 px-5 pb-5 print:block`}>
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

            {/* delete */}
            {/* Delete Account Section */}
<section
  id="delete"
  className="scroll-mt-24 bg-white rounded-3xl border border-slate-200 p-6 md:p-8 mt-6 shadow-sm"
>
  <div className="flex items-center gap-4 mb-6">
    <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
      <Trash2 size={24} className="text-red-600" />
    </div>

    <div>
      <h2 className="text-xl md:text-2xl font-bold text-emerald-950">
        Delete Account
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        Manage your account and personal information.
      </p>
    </div>
  </div>

  <div className="space-y-5 text-sm md:text-base text-slate-600 leading-relaxed">
    <p>
      You can delete your Kaskazi account directly from within
      the app. Navigate to your profile settings and tap the{" "}
      <strong className="text-slate-800">Delete Account</strong>{" "}
      button. You will be asked to confirm your decision before
      your account and associated personal data are permanently
      deleted, subject to applicable data retention requirements.
    </p>

    <p>
      Alternatively, you may request account deletion by emailing{" "}
      <a
        href="mailto:info@canianbuild.com"
        className="font-semibold text-emerald-700 hover:text-emerald-900 underline break-all"
      >
        info@canianbuildkenya.com
      </a>{" "}
      with your full name and registered email address or phone
      number. We will process your request within{" "}
      <strong className="text-slate-800">7 working days.</strong>
    </p>

    {/* Data Retention Notice */}
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 md:p-5">
      <div className="flex items-center gap-2 mb-2">
        <AlertCircle
          size={20}
          className="text-amber-600 shrink-0"
        />

        <h3 className="font-semibold text-amber-900">
          Data Retention Notice
        </h3>
      </div>

      <p className="text-sm text-amber-800 leading-relaxed">
        Some information, including transaction records, booking
        history, and dispute records, may be retained where
        required by law or for legitimate business purposes,
        such as fraud prevention, financial reporting, and
        resolving outstanding disputes, in accordance with
        Kenya's Data Protection Act, 2019.
      </p>
    </div>

    {/* Request Account Deletion Button */}
    <a
      href="mailto:info@canianbuild.com?subject=Kaskazi%20Account%20Deletion%20Request"
      className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200 w-full sm:w-auto"
    >
      <Trash2 size={18} />
      Request Account Deletion
    </a>
  </div>
</section>


            <section id="privacy-contact" className="mt-8 scroll-mt-6 rounded-2xl bg-emerald-950 p-6 text-white print:border print:bg-white print:text-black">
              <h2 className="flex items-center gap-3 text-xl font-bold"><Mail size={24} aria-hidden="true" /> Privacy questions?</h2>
              <p className="mt-3 leading-7 text-emerald-100 print:text-black">Contact our support team to ask about your personal information or request a correction or deletion.</p>
              <p className="mt-4">Email: <a className="break-all font-semibold underline underline-offset-4" href="mailto:support@kaskazi.com">support@kaskazi.com</a></p>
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