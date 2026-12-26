import React from 'react'
import LegalLayout from '../components/LegalLayout'
import { SITE_INFO } from '../data/siteData'

const SECTIONS = [
  {
    heading: '1. Information We Collect',
    paragraphs: [
      `When you visit ${SITE_INFO.brand} or contact us about a project, we may collect limited information you voluntarily provide:`,
    ],
    list: [
      'Contact details such as your name, email address, phone number, and project topic when you reach out via our contact form or email.',
      'Basic preference data stored locally in your browser (such as selected country/currency, language preference, and light/dark theme mode).',
      'Standard technical information (browser type, device size, and referring page) needed to keep the website secure and responsive.',
    ],
  },
  {
    heading: '2. How We Use Your Information',
    list: [
      'Respond to inquiries, prepare project quotes, and deliver requested services.',
      'Remember your preferred currency, language, and appearance settings across visits.',
      'Improve website performance, security, and overall user experience.',
    ],
  },
  {
    heading: '3. Cookies & Local Storage',
    paragraphs: [
      'We use browser local storage and minimal cookies for core conveniences—such as saving your selected currency region, theme preference (Auto/Light/Dark), and Google Translate language choice. You can clear or disable cookies and local storage anytime through your browser settings.',
    ],
  },
  {
    heading: '4. Third-Party Services',
    paragraphs: [
      'Our website uses trusted external services such as Google Fonts (typography) and Google Translate (optional page translation). Clicking email or social links (such as Instagram) opens external services governed by their own privacy policies.',
    ],
  },
  {
    heading: '5. Data Sharing & Security',
    paragraphs: [
      `${SITE_INFO.brand} does not sell, rent, or trade your personal information. Information is shared only when necessary to deliver your requested service or comply with legal obligations.`,
      'We take reasonable technical and organizational steps to safeguard any information shared with us, though no method of internet transmission is 100% guaranteed.',
    ],
  },
  {
    heading: '6. Your Rights',
    paragraphs: [
      `You may request access to, correction of, or deletion of personal information you have submitted to us at any time by emailing ${SITE_INFO.displayEmail}.`,
    ],
  },
  {
    heading: '7. Policy Updates',
    paragraphs: [
      'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.',
    ],
  },
]

export default function Privacy() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy Policy"
      subtitle={`How ${SITE_INFO.brand} respects, uses, and protects your information.`}
      sections={SECTIONS}
    />
  )
}
