import React from "react";
import Layout from "../layouts/Layout";
import {
  Trash2,
  AlertCircle,
  Building2,
} from "lucide-react";

// Replace these values with verified details before publishing.
const policy = {
  company: "Canian Build Kenya Ltd",
  email: "info@canianbuildkenya.com",
  address: "[Registered business address]",
  effectiveDate: "17/12/2026",
};

const sections = [
  { title: "Introduction", body: [`UNIT is a property and construction management platform operated by ${policy.company}. This Privacy Policy explains how personal information is collected, used, shared, retained and protected when you use UNIT's website, mobile applications and related services.`, "UNIT may process information on behalf of organizations that manage properties, tenants and construction projects. Those organizations may also have their own privacy notices and responsibilities as data controllers."] },
  { title: "Information we collect", items: ["Account information: names, email addresses, telephone numbers, authentication information and organization memberships.", "Property and tenancy information: property and unit details, tenant contact information, identification details where required, lease agreements, emergency contacts, invoices and payment records.", "Construction and maintenance information: project records, tasks, reports, maintenance requests, photographs, documents, worker assignments and job progress.", "Payment information: transaction references, amounts, payment status and related billing records. Payment providers may collect additional payment details directly.", "Technical information: device information, IP addresses, application logs and diagnostic information where collected.", "Communications: messages, support requests, feedback and notifications associated with your use of UNIT."] },
  { title: "How we use your information", items: ["Create and administer accounts, organizations, roles and access permissions.", "Manage properties, leases, tenants, construction projects and maintenance activities.", "Coordinate worker applications, job assignments, approvals, payments and completion verification.", "Process subscriptions, invoices, payment confirmations and financial records.", "Send operational notifications, respond to support requests and maintain service security.", "Investigate fraud, resolve disputes, comply with legal obligations and improve the platform."] },
  { title: "Legal grounds for processing", body: ["Where applicable, we process personal information to perform a contract, comply with legal obligations, pursue legitimate interests that do not override your rights, or based on your consent. Where UNIT acts as a processor, it processes information under the instructions of the relevant organization, subject to applicable law.", "Where processing relies on consent, you may withdraw that consent without affecting the lawfulness of processing that occurred before withdrawal."] },
  { title: "Device permissions", items: ["Camera: used when you choose to scan worker verification QR codes or capture relevant maintenance and project photographs.", "Photos and files: used when you choose to upload documents, images or other supporting records.", "Location: where enabled, used to support property, project or maintenance service locations.", "Notifications: used to deliver relevant account, maintenance, approval and payment updates."], body: ["You can manage device permissions through your device settings. Disabling a permission may prevent the corresponding feature from functioning."] },
  { title: "Kaskazi and third-party integrations", body: ["When an authorized user publishes a maintenance job to Kaskazi, relevant information may be shared with Kaskazi to arrange the service. This may include the job description, service category, service location, schedule, necessary contact information, booking references and payment or completion status.", "Information should be limited to what is necessary to provide the requested service. Kaskazi and other independent service providers may process information under their own privacy policies."] },
  { title: "Payments and financial information", body: ["UNIT supports payment-related workflows, including subscriptions, invoices and maintenance payment approvals. Where Paystack or another payment provider is used, that provider processes the payment under its applicable terms and privacy policy.", "UNIT may retain transaction references, amounts, currency, payment status and verification records for accounting, reconciliation, support and legal compliance."] },
  { title: "How information is shared", items: ["Authorized organization owners, managers, staff and other users according to their roles and responsibilities.", "Workers and service providers where necessary to fulfill an authorized service request.", "Hosting, storage, communications, payment and other technology providers that support UNIT.", "Regulators, courts or other authorities where disclosure is legally required or otherwise permitted by law.", "Other recipients where you have provided valid consent or another lawful basis applies."] },
  { title: "Data storage and international transfers", body: ["Information may be processed by infrastructure and service providers in Kenya or other countries. Where personal information is transferred outside Kenya, applicable data protection requirements and appropriate safeguards must be observed."] },
  { title: "Data retention", body: ["Personal information is retained for as long as necessary for the purposes described in this policy, including providing services, maintaining contractual and financial records, resolving disputes and meeting legal obligations.", "Retention may vary according to the type of information, applicable law and the instructions of the organization responsible for the data. Information no longer required should be securely deleted or anonymized."] },
  { title: "Data security", body: ["UNIT uses authentication and organization-based access controls to help restrict access to authorized users. We seek to apply appropriate technical and organizational safeguards against unauthorized access, loss, misuse and disclosure.", "No electronic system can guarantee absolute security. Users should protect their credentials and promptly report suspected unauthorized access."] },
  { title: "Your privacy rights", body: ["Subject to applicable law, including Kenya's Data Protection Act, 2019, you may have rights to be informed about processing, access your personal information, request correction or deletion, object to processing, request restriction or portability where applicable, and withdraw consent.", `To exercise your rights, contact ${policy.email}. We may need to verify your identity. Where your information is controlled by an organization using UNIT, we may refer your request to that organization. You may also lodge a complaint with Kenya's Office of the Data Protection Commissioner.`] },
  { title: "Account and data deletion", body: [`You may request deletion of your UNIT account and associated personal information by contacting ${policy.email}. Include your registered email address and indicate that you are requesting account deletion. Do not send your password or payment credentials.`, "Certain information may need to be retained for legal, accounting, security or dispute-resolution purposes. Records controlled by an organization, such as tenancy and financial records, may require separate handling by that organization. Deleting the application from your device does not delete your account."] },
  { title: "Cookies and local storage", body: ["UNIT may use cookies, local storage or similar technologies to maintain authentication, remember preferences and support essential website and application functionality. Where non-essential technologies are used, applicable notice and consent requirements apply."] },
  { title: "Children's privacy", body: ["UNIT is intended for authorized users managing properties, tenancies, projects and related services, rather than for use by children. Where records contain children's personal information, the responsible organization must ensure that processing complies with applicable requirements for children's data."] },
  { title: "Changes to this policy", body: ["We may update this Privacy Policy to reflect changes in our services, processing practices or legal requirements. The revised policy will be published on this page with an updated effective date. Where required, we will provide additional notice."] },
];

export default function UnitPrivacyPolicy() {
  return (
    <Layout>
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <span className="text-sm font-bold tracking-[0.25em] text-sky-300">UNIT</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">Privacy Policy</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">How we handle personal information across our property, construction and maintenance management services.</p>
          <p className="mt-6 text-sm text-slate-400">Effective date: {policy.effectiveDate}</p>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <nav aria-label="Privacy policy contents" className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Contents</h2>
            <ol className="space-y-2 text-sm">
              {sections.map((section, index) => <li key={section.title}><a className="block rounded-lg px-2 py-1 text-slate-600 hover:bg-slate-100 hover:text-sky-700 focus-visible:outline focus-visible:outline-sky-600" href={`#section-${index + 1}`}>{index + 1}. {section.title}</a></li>)}
              <li><a className="block px-2 py-1 text-sky-700" href="#contact">17. Contact us</a></li>
            </ol>
          </nav>
        </aside>
        <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          {sections.map((section, index) => (
            <section key={section.title} id={`section-${index + 1}`} className="scroll-mt-8 border-b border-slate-200 pb-8 mb-8">
              <h2 className="mb-4 text-xl font-bold sm:text-2xl">{index + 1}. {section.title}</h2>
              {section.body?.map((paragraph, i) => <p key={i} className="mb-4 leading-7 text-slate-600">{paragraph}</p>)}
              {section.items && <ul className="list-disc space-y-3 pl-5 leading-7 text-slate-600">{section.items.map((item, i) => <li key={i}>{item}</li>)}</ul>}
            </section>
          ))}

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
      <h2 className="text-xl md:text-2xl font-bold text-slate-900">
        Delete Account
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        Manage your UNIT account and personal information.
      </p>
    </div>
  </div>

  <div className="space-y-5 text-sm md:text-base text-slate-600 leading-relaxed">
    <p>
      You have the right to request the deletion of your UNIT
      account and associated personal information. Deleting your
      account will remove your access to UNIT's property
      management, construction management, maintenance, and
      organization management services.
    </p>

    <p>
      To request account deletion, navigate to your profile
      settings within the UNIT mobile application and select
      the{" "}
      <strong className="text-slate-800">
        Delete Account
      </strong>{" "}
      option, where available. Follow the confirmation
      instructions to submit your request.
    </p>

    <p>
      Alternatively, you may request account deletion by emailing{" "}
      <a
        href="mailto:info@canianbuild.com"
        className="font-semibold text-blue-700 hover:text-blue-900 underline break-all"
      >
        info@canianbuild.com
      </a>{" "}
      with your full name and registered email address or phone
      number. We may request additional information to verify
      your identity before processing your request.
    </p>

    <p>
      We aim to process verified account deletion requests
      within{" "}
      <strong className="text-slate-800">
        7 working days
      </strong>
      , subject to applicable legal obligations and any
      outstanding account responsibilities.
    </p>

    {/* Information Subject to Deletion */}
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 md:p-5">
      <h3 className="font-semibold text-slate-900 mb-3">
        Information Subject to Deletion
      </h3>

      <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
        <li>Personal profile and account information.</li>

        <li>Login credentials and authentication information.</li>

        <li>Personal preferences and notification settings.</li>

        <li>Registered device information and active sessions.</li>

        <li>
          Personal information that is no longer required for
          legitimate or lawful purposes.
        </li>
      </ul>
    </div>

    {/* Organization Account Notice */}
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 md:p-5">
      <div className="flex items-center gap-2 mb-2">
        <Building2
          size={20}
          className="text-blue-600 shrink-0"
        />

        <h3 className="font-semibold text-blue-900">
          Organization Accounts and Responsibilities
        </h3>
      </div>

      <p className="text-sm text-blue-800 leading-relaxed">
        If you are an organization owner, administrator,
        property manager, project manager, or another authorized
        organization member, deleting your personal account
        does not automatically delete the organization or its
        business records.
      </p>

      <p className="text-sm text-blue-800 leading-relaxed mt-3">
        Organization owners may be required to transfer
        ownership, resolve outstanding subscriptions, payments,
        maintenance bookings, or other responsibilities before
        their account deletion request can be completed.
        Organization records may remain accessible to other
        authorized members where there is a lawful basis for
        retaining them.
      </p>
    </div>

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
        Certain information may be retained after account
        deletion where necessary and permitted by law,
        including:
      </p>

      <ul className="list-disc pl-5 space-y-2 mt-3 text-sm text-amber-800">
        <li>Financial transactions, invoices, and receipts.</li>

        <li>Property ownership and tenancy records.</li>

        <li>Lease agreements and contractual documents.</li>

        <li>Construction project and audit records.</li>

        <li>Kaskazi maintenance bookings and payment records.</li>

        <li>Dispute resolution and fraud prevention records.</li>

        <li>Records required for tax and regulatory compliance.</li>
      </ul>

      <p className="text-sm text-amber-800 leading-relaxed mt-3">
        Retained information will be protected, subject to
        appropriate access restrictions, and kept only for as
        long as necessary for the applicable lawful purpose,
        in accordance with Kenya's Data Protection Act, 2019.
      </p>
    </div>

    {/* Third-Party Services */}
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 md:p-5">
      <h3 className="font-semibold text-slate-900 mb-2">
        Third-Party Services
      </h3>

      <p className="text-sm text-slate-600 leading-relaxed">
        Deleting your UNIT account does not automatically
        delete any separate account you may have with
        third-party service providers, including Kaskazi and
        payment service providers. Where applicable, you may
        need to submit a separate deletion request to those
        providers.
      </p>
    </div>

    {/* Request Account Deletion Button */}
    <a
      href="mailto:info@canianbuild.com?subject=UNIT%20Account%20Deletion%20Request&body=Hello%20UNIT%20Support%2C%0A%0AI%20would%20like%20to%20request%20the%20deletion%20of%20my%20UNIT%20account.%0A%0AFull%20Name%3A%0ARegistered%20Email%3A%0ARegistered%20Phone%20Number%3A%0A%0AThank%20you."
      className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200 w-full sm:w-auto"
    >
      <Trash2 size={18} />
      Request Account Deletion
    </a>

    <p className="text-xs text-slate-500">
      For your security, never include your password, payment
      PIN, or other sensitive authentication credentials in
      your account deletion request.
    </p>
  </div>
</section>


          <section id="contact" className="scroll-mt-8">
            <h2 className="text-2xl font-bold">17. Contact us</h2>
            <p className="mt-4 leading-7 text-slate-600">For privacy questions, complaints or account deletion requests, contact:</p>
            <div className="mt-5 break-words rounded-xl bg-slate-100 p-5 leading-7">
              <p className="font-semibold">{policy.company}</p>
              <p>{policy.address}</p>
              <p>Email: <a className="text-sky-700 underline" href={`mailto:${policy.email}`}>{policy.email}</a></p>
              <p className="mt-3 text-sm">Kenya data protection authority: <a className="text-sky-700 underline" href="https://www.odpc.go.ke/" target="_blank" rel="noopener noreferrer">Office of the Data Protection Commissioner</a></p>
            </div>
          </section>
        </article>
      </div>
      <footer className="border-t border-slate-200 px-6 py-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} UNIT. All rights reserved.</footer>
    </main>
    </Layout>
  );
}