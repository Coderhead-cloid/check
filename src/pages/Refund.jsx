import React from 'react'
import LegalLayout from '../components/LegalLayout'
import { SITE_INFO } from '../data/siteData'

const SECTIONS = [
  {
    heading: '1. Overview',
    paragraphs: [
      `At ${SITE_INFO.brand}, we aim for complete transparency in pricing, milestones, and client expectations. Because digital design and web development services involve dedicated time and custom work, refunds are handled according to the project stage described below.`,
    ],
  },
  {
    heading: '2. Before Work Begins',
    paragraphs: [
      'If you cancel your project before discovery, wireframing, design, or development work has started, you may request a full refund of any advance deposit (less any non-refundable payment gateway or transaction fees).',
    ],
  },
  {
    heading: '3. During Active Milestones',
    list: [
      'Initial concept or design phase: If you choose to cancel after initial concepts are delivered but before final approval, the refund will be prorated based on work completed to date.',
      'Development & integration phase: Payments for completed milestones, custom coding, or approved design stages are non-refundable once delivered.',
      'Project pauses: If a client pauses communication for more than 30 days, completed work remains billable and work resumes subject to team availability.',
    ],
  },
  {
    heading: '4. Non-Refundable Items',
    list: [
      'Completed and delivered websites, templates, UI/UX handoff files, or approved milestones.',
      'Third-party costs purchased on your behalf, including domains, hosting, SSL certificates, paid plugins, themes, stock assets, or ad spend.',
      'Rush or priority scheduling fees once work has been reserved and initiated.',
    ],
  },
  {
    heading: '5. Revisions Before Refunds',
    paragraphs: [
      'If a deliverable does not match the agreed project brief, please contact us within 7 days of delivery so we can review and make reasonable revisions to meet the agreed scope before discussing cancellation.',
    ],
  },
  {
    heading: '6. How to Request a Refund',
    paragraphs: [
      `Send an email to ${SITE_INFO.displayEmail} with your name, invoice or project reference, and the reason for your request. Approved refunds are reviewed within 5 business days and issued back to the original payment method within 7–14 business days depending on your bank or provider.`,
    ],
  },
]

export default function Refund() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Refund Policy"
      subtitle={`How cancellations, milestone work, and refund requests are handled at ${SITE_INFO.brand}.`}
      sections={SECTIONS}
    />
  )
}
