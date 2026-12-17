import React from "react";
import Layout from "../layouts/Layout";
// Replace these values with verified details before publishing.
const policy = {
  company: "Canian Build Kenya",
  email: "info@canianbuildkenya.com",
  address: "Nairobi, Kenya",
  effectiveDate: "17/12/2026",
};

const sections = [
  { title: "Acceptance of terms", body: [`These Terms of Service govern your use of UNIT, a property and construction management platform operated by ${policy.company}. By creating an account or using UNIT, you agree to these terms. If you do not agree, do not use the service. If acting for an organization, you confirm that you have authority to bind it.`] },
  { title: "Scope of services", body: ["UNIT provides digital tools for property, tenancy, construction project, maintenance, financial record and organization management. Features may vary by subscription, role and availability. UNIT does not itself provide legal, engineering, accounting or property valuation advice."] },
  { title: "Eligibility and accounts", items: ["You must be at least 18 years old and legally capable of entering into an agreement to register an account.", "Provide accurate information and keep your account details current.", "Protect your credentials and report suspected unauthorized access promptly.", "Do not impersonate another person or access an account without authorization."] },
  { title: "Organizations and user roles", body: ["Organization owners and administrators are responsible for granting appropriate permissions, managing memberships and removing access when no longer required. Managers, staff and other users must act within their assigned authority. Users must not bypass organization boundaries or access records without permission."] },
  { title: "Property and tenancy management", body: ["Organizations are responsible for the accuracy and lawful use of property, tenant, lease, invoice and payment records. UNIT does not replace legally required notices, inspections, agreements or professional advice. Users remain responsible for compliance with applicable tenancy and property laws."] },
  { title: "Construction project management", body: ["Project schedules, budgets, reports and approvals are management tools. Organizations and appointed professionals remain responsible for site safety, permits, technical decisions, statutory compliance and the quality of construction work."] },
  { title: "Maintenance and Kaskazi integration", body: ["Authorized managers may publish maintenance jobs to Kaskazi, review applications and select workers. Relevant booking information may be shared with Kaskazi as described in our Privacy Policy. Kaskazi and participating service providers may have separate terms. Worker availability and successful matching are not guaranteed.", "Users must provide accurate job descriptions, safe access and relevant site instructions. Any additional work or material charges must be agreed through the applicable authorized process before being incurred."] },
  { title: "Approval, payment and completion", items: ["The applicable service price is determined through the Kaskazi pricing and worker selection process.", "A property manager may request owner approval of the locked job price. Approval alone does not constitute payment.", "Authorized owners must review the amount and complete payment through the supported payment provider. Payment is confirmed only after successful verification.", "Where required, the manager verifies worker arrival and inspects completed work before confirming completion. Confirmation may trigger settlement under the applicable booking terms. Do not confirm work that has not been satisfactorily completed.", "Report disputed work, incorrect charges or payment discrepancies promptly through the available support process."] },
  { title: "Subscriptions and billing", body: ["Paid features are subject to the plan, price, billing period and renewal terms disclosed at purchase. Where automatic renewal is offered and authorized, it follows the disclosed renewal terms. Users are responsible for applicable charges and taxes. Cancellation, renewal and plan changes are governed by the terms presented at purchase and applicable law. Payment providers may impose their own terms."] },
  { title: "Cancellations and refunds", body: ["Cancellation and refund eligibility depends on the applicable subscription or booking terms, the stage of service delivery and applicable law. Contact support with the relevant transaction or booking reference. Refund requests may require verification and coordination with the payment provider or Kaskazi. Nothing in these terms limits mandatory consumer refund rights."] },
  { title: "Acceptable use", items: ["Do not use UNIT for fraud, unlawful discrimination, harassment or other unlawful conduct.", "Do not upload malicious software, unlawful material or information you have no right to share.", "Do not manipulate approvals, pricing, payment records, QR verification or completion confirmations.", "Do not interfere with service security, attempt unauthorized access or misuse another organization's information."] },
  { title: "User content and privacy", body: ["You retain your rights in the content you lawfully submit. You authorize UNIT to process that content as necessary to provide, secure and support the service, subject to applicable law and our Privacy Policy. You must have the necessary authority to submit third-party personal information and documents. See the Privacy Policy for information about data handling and privacy rights."] },
  { title: "Intellectual property", body: ["UNIT and its licensors retain rights in the platform, software, branding and other proprietary materials. Subject to these terms, you may use UNIT for its intended purposes. You may not reproduce, redistribute or exploit proprietary materials without permission except where permitted by law."] },
  { title: "Service availability and third parties", body: ["We aim to provide a reliable service, but interruptions, maintenance, errors and third-party outages may occur. Features may change over time. Users should maintain appropriate copies of important records. Third-party services, including payment providers and Kaskazi, may be subject to separate agreements."] },
  { title: "Suspension and termination", body: ["Access may be restricted or suspended where reasonably necessary to address security threats, unlawful activity, material breaches or unpaid charges, subject to applicable law and contractual notice requirements. Users may request account closure through support. Outstanding obligations and lawful record retention may continue after termination."] },
  { title: "Responsibility and liability", body: ["To the extent permitted by applicable law, UNIT is not responsible for losses caused by unauthorized user actions, inaccurate user records or independent third-party conduct outside its reasonable control. Nothing in these terms excludes liability that cannot lawfully be excluded, or limits mandatory consumer or data protection rights. Each party remains responsible for its own legal and contractual obligations."] },
  { title: "Governing law and disputes", body: ["These terms are governed by the laws of Kenya, subject to mandatory protections applicable to users. Parties are encouraged to contact support and attempt to resolve disputes amicably. Unresolved disputes may be referred to a competent court or other lawful dispute resolution forum. Nothing prevents a user from contacting an appropriate regulator or exercising statutory rights."] },
  { title: "Changes to these terms", body: ["We may revise these terms to reflect changes in services or legal requirements. Updated terms will be published with a revised effective date. Where required, we will provide notice and obtain acceptance before changes take effect."] },
];

export default function UnitTermsOfService() {
  return (
    <Layout>
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <span className="text-sm font-bold tracking-[0.25em] text-sky-300">UNIT</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">Terms of Service</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">The terms governing your use of UNIT’s property, construction and maintenance management services.</p>
          <p className="mt-6 text-sm text-slate-400">Effective date: {policy.effectiveDate}</p>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <nav aria-label="Terms of service contents" className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Contents</h2>
            <ol className="space-y-2 text-sm">
              {sections.map((section, index) => <li key={section.title}><a className="block rounded-lg px-2 py-1 text-slate-600 hover:bg-slate-100 hover:text-sky-700 focus-visible:outline focus-visible:outline-sky-600" href={`#section-${index + 1}`}>{index + 1}. {section.title}</a></li>)}
              <li><a className="block px-2 py-1 text-sky-700" href="#contact">19. Contact us</a></li>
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
          <section id="contact" className="scroll-mt-8">
            <h2 className="text-2xl font-bold">19. Contact us</h2>
            <p className="mt-4 leading-7 text-slate-600">For questions about these terms, billing, disputes or account support, contact:</p>
            <div className="mt-5 break-words rounded-xl bg-slate-100 p-5 leading-7">
              <p className="font-semibold">{policy.company}</p>
              <p>{policy.address}</p>
              <p>Email: <a className="text-sky-700 underline" href={`mailto:${policy.email}`}>{policy.email}</a></p>
              <p className="mt-3 text-sm"><a className="text-sky-700 underline" href="/unit/privacy-policy">Read our Privacy Policy</a></p>
            </div>
          </section>
        </article>
      </div>
      <footer className="border-t border-slate-200 px-6 py-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} UNIT. All rights reserved.</footer>
    </main>
    </Layout>
  );
}