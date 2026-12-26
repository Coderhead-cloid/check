import React from 'react'
import LegalLayout from '../components/LegalLayout'
import { SITE_INFO } from '../data/siteData'

const SECTIONS = [
  {
    heading: '1. Acceptance of Terms',
    paragraphs: [
      `By accessing or using the ${SITE_INFO.brand} website or engaging our web development, design, CMS, SEO, or maintenance services, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our website or services.`,
    ],
  },
  {
    heading: '2. Scope of Services & Quotes',
    paragraphs: [
      'Every project is delivered according to the agreed proposal, statement of work, or selected plan. Timelines, pricing, and deliverables are confirmed in writing before work begins.',
      'Requests outside the agreed scope—such as additional pages, custom integrations, or major redesigns after approval—will be quoted separately before work proceeds.',
    ],
  },
  {
    heading: '3. Client Responsibilities',
    list: [
      'Provide accurate project briefs, brand assets, copy, and feedback on time to keep launch schedules on track.',
      'Ensure you own or have permission to use all text, images, fonts, trademarks, and third-party assets supplied to us.',
      'Maintain valid hosting, domain, and third-party service accounts unless explicitly included in your agreement.',
    ],
  },
  {
    heading: '4. Payments & Pricing',
    paragraphs: [
      'Displayed pricing adapts by region (INR, EUR, USD) for convenience. Final invoices reflect the currency and milestone schedule confirmed in your written quote.',
      'Work typically begins upon receipt of the agreed advance payment, with remaining balances due upon milestone completion or prior to final deployment and source handoff.',
    ],
  },
  {
    heading: '5. Intellectual Property',
    paragraphs: [
      `Upon full and final payment, ownership of the custom deliverables created specifically for your project transfers to you. ${SITE_INFO.brand} retains ownership of pre-existing templates, reusable tooling, libraries, and third-party licensed assets.`,
      `Unless otherwise agreed in writing, ${SITE_INFO.brand} may showcase the completed project in our portfolio and marketing materials.`,
    ],
  },
  {
    heading: '6. Support & Revisions',
    paragraphs: [
      'Post-launch support windows depend on the plan selected (for example, 10 days or 30 days after handoff). Ongoing maintenance, feature additions, and third-party plugin or platform updates beyond that period can be covered under a separate support plan.',
    ],
  },
  {
    heading: '7. Limitation of Liability',
    paragraphs: [
      `${SITE_INFO.brand} is not liable for indirect, incidental, or consequential damages arising from third-party hosting outages, domain expirations, external API changes, or unauthorized modifications made after handoff.`,
    ],
  },
  {
    heading: '8. Updates to These Terms',
    paragraphs: [
      'We may update these Terms & Conditions periodically to reflect changes in our services or legal requirements. Continued use of our website after updates constitutes acceptance of the revised terms.',
    ],
  },
]

export default function Terms() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms & Conditions"
      subtitle={`Clear, straightforward guidelines for working with ${SITE_INFO.brand} and using our website.`}
      sections={SECTIONS}
    />
  )
}
