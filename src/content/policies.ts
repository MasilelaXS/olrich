export type Policy = {
  path: string
  title: string
  description: string
  sections: [string, string][]
}

export const policies: Policy[] = [
  {
    path: '/terms-and-conditions/',
    title: 'Terms and Conditions',
    description:
      'Terms for using Olrich Academy’s website, comparing programmes and contacting admissions.',
    sections: [
      [
        'Using this website',
        'You can browse, compare and share links to programmes for study or career planning. Use the website lawfully. Do not interfere with its operation, impersonate another person or submit someone else’s personal details without authority.',
      ],
      [
        'Programme information',
        'The catalogue describes the listed qualifications, skills programmes and certifications. An NQF level describes the programme. Check the separate entry requirements before you apply. Ask admissions to confirm availability, fees, intake dates and current requirements before making a commitment.',
      ],
      [
        'Enquiries and enrolment',
        'Selecting a programme prepares an enquiry. Sending the message does not reserve a place, register you, or create an obligation to pay. Ask admissions for the application process and the enrolment, payment and cancellation terms that apply to your chosen programme.',
      ],
      [
        'Content and external services',
        'Olrich Academy and the respective rights holders retain their rights in the website content, photographs and trademarks. Ask for permission before reusing material unless the law allows your use. WhatsApp, email services and Google Maps have their own terms.',
      ],
      [
        'Your rights',
        'These website terms are governed by South African law. They do not limit rights or remedies that the law protects. Contact the Academy if you find incorrect information or need help resolving a concern.',
      ],
    ],
  },
  {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    description:
      'How Olrich Academy handles information when you browse the website or send an enquiry.',
    sections: [
      [
        'Browsing and searching',
        'You can browse without an account. Your browser sends technical details such as your IP address, requested address and browser information to the hosting service to load the site. Search words and filters can appear in page addresses, browser history and server logs. Keep personal information out of the programme search.',
      ],
      [
        'Contacting admissions',
        'Choosing a topic or programme creates a draft in your browser. Opening WhatsApp passes the draft to that service. Choosing email opens your email application. The Academy receives your message when you send it. This may include your name, phone number or email address, programme choice and anything else you include.',
      ],
      [
        'Why we use your details',
        'Olrich Academy uses your enquiry to answer your question and help with the steps you request before applying. Sharing your details is voluntary. We need a way to reach you to reply. Please leave ID numbers, banking information and certificates out of an initial enquiry. Ask admissions how to provide documents securely.',
      ],
      [
        'Service providers and retention',
        'Hosting, messaging and email providers may process information outside South Africa. Google Maps receives the campus address when you follow the directions link. Each provider applies its own privacy and storage rules. For details of how long the Academy keeps a particular enquiry, contact us using the details below.',
      ],
      [
        'Your rights under POPIA',
        'Under South Africa’s Protection of Personal Information Act, you may ask whether we hold your personal information and request access, correction or deletion where applicable. You may object to processing on lawful grounds or withdraw consent where processing relies on it. We may need to verify your identity. You may also lodge a complaint with the Information Regulator.',
      ],
    ],
  },
  {
    path: '/cookie-policy/',
    title: 'Cookie Policy',
    description:
      'How the website uses browser storage, search addresses and links to other services.',
    sections: [
      [
        'Cookies',
        'A cookie is a small piece of information that a website can ask your browser to store and send back on later requests. The Olrich Academy website application sets no cookies and includes no advertising pixels or third-party analytics.',
      ],
      [
        'Remembering your place',
        'The site uses session storage to remember your scroll position when you return to a page. Your browser usually clears this storage when you close the tab. Your comparison choices stay in page memory and reset when you reload. Search filters are part of the web address and may remain in your history.',
      ],
      [
        'Other services',
        'When you follow links to WhatsApp or Google Maps, those services may use cookies or other storage under their own policies. Opening an email draft uses your chosen email application.',
      ],
      [
        'Your controls',
        'Use the privacy or site settings in your browser to inspect, block or clear cookies and site data. Clearing history removes saved search addresses from that browser. If storage is disabled, the site may lose your previous scrolling position.',
      ],
    ],
  },
  {
    path: '/accessibility/',
    title: 'Accessibility',
    description:
      'Ways to navigate the website, control motion and get help with programme information.',
    sections: [
      [
        'Keyboard navigation',
        'Press Tab to reach the skip link at the top of the page. Press Enter to move to the main content. Use Tab and Shift+Tab to move between controls. Escape closes the study menu or comparison window.',
      ],
      [
        'Slideshow controls',
        'Use the pause control to stop the homepage slideshow or the organisational values on the About page. Use the previous and next buttons to move at your own pace. Enabling reduced motion on your device turns off automatic rotation.',
      ],
      [
        'Request assistance',
        'If a page is difficult to use, tell us which page you were visiting and what you were trying to do. You can also ask for programme details by email or WhatsApp.',
      ],
    ],
  },
]
