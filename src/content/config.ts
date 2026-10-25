// ─────────────────────────────────────────────────────────────
//  OcuPaws — Central Content & Configuration
//  Replace placeholder values before going live.
//  Fields marked [PLACEHOLDER] require real content from client.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  name: 'OcuPaws',
  tagline: 'One Drop. Fast Healing. Powerful Protection.',
  description:
    'A novel dual-action, non-antibiotic treatment for corneal eye injuries and infections in pets and livestock.',
  url: 'https://ocupaws.com', // [PLACEHOLDER] update with live domain
  email: 'info@ocupaws.com',   // [PLACEHOLDER]
  phone: '+1 (555) 000-0000',  // [PLACEHOLDER]
  address: 'City, Country',    // [PLACEHOLDER]
  social: {
    linkedin: 'https://linkedin.com/company/ocupaws', // [PLACEHOLDER]
    twitter:  'https://twitter.com/ocupaws',          // [PLACEHOLDER]
  },
}

export const nav = {
  links: [
    { label: 'About',              href: '#about' },
    { label: 'For Vets',           href: '#for-vets' },
    { label: 'For Animal Owners',  href: '#for-owners' },
    { label: 'For Pharma',         href: '#for-pharma' },
    { label: 'Science',            href: '#science' },
    { label: 'Evidence',           href: '#evidence' },
    { label: 'Contact',            href: '#contact' },
  ],
  cta: { label: 'Get in touch', href: '#contact' },
}

export const hero = {
  eyebrow:   'Advancing animal eye care',
  headline:  'One drop.\nFast healing.\nPowerful protection.',
  subheading:
    'A novel dual-action, non-antibiotic treatment for corneal eye injuries and infections in pets and livestock.',
  cta: [
    { label: 'For veterinary professionals', href: '#for-vets',   variant: 'primary' as const },
    { label: 'For animal owners',            href: '#for-owners', variant: 'secondary' as const },
  ],
  trustBadges: [
    'Non-antibiotic approach',
    'For pets & livestock',
    'Developed for veterinary use',
  ],
}

export const audienceRouter = {
  heading: 'Who are you?',
  cards: [
    {
      icon:    'Stethoscope',
      title:   "I'm a vet",
      body:    'Learn how OcuPaws could offer an alternative to standard antibiotics and improve patient outcomes.',
      cta:     'Explore veterinary use',
      href:    '#for-vets',
      accent:  'aqua',
    },
    {
      icon:    'Heart',
      title:   "I own or care for animals",
      body:    'Discover a safer, easier way to care for pets or livestock with a gentler approach to eye health.',
      cta:     'Learn more',
      href:    '#for-owners',
      accent:  'primary',
    },
    {
      icon:    'Briefcase',
      title:   "I'm from pharma",
      body:    'Explore commercial and licensing opportunities with a differentiated animal-health platform.',
      cta:     'Partner with us',
      href:    '#for-pharma',
      accent:  'accent',
    },
  ],
}

export const problem = {
  eyebrow:  'The challenge',
  heading:  'Eye injuries and infections need better options.',
  subtext:
    'Corneal conditions are among the most common—and painful—problems affecting animals, yet current treatments fall short in important ways.',
  cards: [
    {
      icon:    'AlertCircle',
      title:   'Common and serious',
      body:    'Corneal ulcers and injuries affect millions of pets and livestock each year. Left untreated or under-treated, they can lead to permanent vision loss.',
      tag:     'Prevalence',
    },
    {
      icon:    'Pill',
      title:   'Overreliance on antibiotics',
      body:    'Standard treatment often relies on broad-spectrum antibiotics, contributing to antimicrobial resistance and leaving the underlying healing process unsupported.',
      tag:     'Treatment gap',
    },
    {
      icon:    'Clock',
      title:   'Slow healing, poor outcomes',
      body:    'Many animals experience prolonged healing times, repeat infections, and significant discomfort during recovery, creating burden for owners and vets alike.',
      tag:     'Outcomes',
    },
  ],
}

export const solution = {
  eyebrow:  'Our approach',
  heading:  'A dual-action, non-antibiotic approach.',
  subtext:
    "OcuPaws combines two complementary actions in a single formulation: accelerating the body's natural healing response while providing targeted infection protection—without antibiotics.",
  pillars: [
    {
      icon:    'Zap',
      title:   'Supports faster wound healing',
      body:    'The formulation is designed to activate the cornea\'s natural repair mechanisms, promoting faster re-epithelialisation and tissue recovery.',
    },
    {
      icon:    'Shield',
      title:   'Helps fight infection',
      body:    'A complementary antimicrobial mechanism provides protection against the bacteria most commonly implicated in corneal infections—without conventional antibiotics.',
    },
    {
      icon:    'Ban',
      title:   'Non-antibiotic alternative',
      body:    'By avoiding traditional antibiotics, OcuPaws reduces the risk of resistance development and addresses growing regulatory pressure around antimicrobial use in animals.',
    },
    {
      icon:    'PawPrint',
      title:   'Designed for veterinary use',
      body:    'Formulated with the practical realities of veterinary practice in mind: easy to administer, suitable for pets and livestock, and with a safety profile designed for animal use.',
    },
  ],
  mechanism: {
    heading: 'How OcuPaws works',
    steps: [
      { label: 'Apply',   description: 'A single drop is applied to the affected eye, delivering the active components directly to the corneal surface.' },
      { label: 'Protect', description: 'The antimicrobial component immediately begins working to reduce pathogen load at the site of injury or infection.' },
      { label: 'Heal',    description: 'The healing-support component activates the cornea\'s regenerative pathway, accelerating cellular repair and re-epithelialisation.' },
      { label: 'Recover', description: 'With infection controlled and healing supported simultaneously, the animal recovers more quickly and with less discomfort.' },
    ],
  },
}

export const benefits = {
  eyebrow: 'Why OcuPaws',
  heading: 'Measurable difference. Meaningful outcomes.',
  metrics: [
    {
      value:    '[X]×',          // [PLACEHOLDER] replace with validated figure
      label:    'Faster healing',
      detail:   'Compared to untreated controls in preclinical studies. [PLACEHOLDER — confirm with clinical data]',
      icon:     'TrendingUp',
    },
    {
      value:    '[X]%',          // [PLACEHOLDER]
      label:    'Infection protection',
      detail:   'Reduction in pathogen load in in vitro models. [PLACEHOLDER — confirm with clinical data]',
      icon:     'ShieldCheck',
    },
    {
      value:    '0',
      label:    'Traditional antibiotics',
      detail:   'OcuPaws works without conventional antibiotics, supporting responsible antimicrobial stewardship.',
      icon:     'Ban',
    },
    {
      value:    '2-in-1',
      label:    'Dual action',
      detail:   'A single formulation that both supports healing and provides infection protection.',
      icon:     'Layers',
    },
  ],
}

export const science = {
  eyebrow: 'The science',
  heading: 'Built on science. Designed for animals.',
  subtext:
    'OcuPaws is based on a differentiated mechanism designed specifically for the unique biology of animal corneal tissue.',
  tabs: [
    {
      id:      'mechanism',
      label:   'Mechanism of action',
      content: [
        {
          heading: 'Dual-action platform',
          body:    '[PLACEHOLDER] Detailed description of the mechanism of action, including the molecular pathways involved in both the healing-support and antimicrobial components. Replace with validated scientific description following regulatory review.',
        },
        {
          heading: 'Healing support pathway',
          body:    '[PLACEHOLDER] Explanation of how the formulation interacts with corneal epithelial cells to promote regeneration, including any growth factor modulation, cell migration support, or barrier restoration mechanisms.',
        },
        {
          heading: 'Antimicrobial mechanism',
          body:    '[PLACEHOLDER] Description of the non-antibiotic antimicrobial mechanism, the spectrum of activity, and the basis for reduced resistance risk.',
        },
      ],
    },
    {
      id:      'safety',
      label:   'Safety & tolerability',
      content: [
        {
          heading: 'Safety profile',
          body:    '[PLACEHOLDER] Summary of safety and tolerability data from preclinical studies. Include species studied, dose ranges evaluated, and key safety observations.',
        },
        {
          heading: 'Ocular tolerability',
          body:    '[PLACEHOLDER] Data on local ocular tolerability, including irritation scoring, intraocular pressure effects, and any systemic absorption findings.',
        },
      ],
    },
    {
      id:      'evidence',
      label:   'Evidence & development',
      content: [
        {
          heading: 'Development stage',
          body:    '[PLACEHOLDER] Current stage of development (e.g., preclinical, Phase I, IND filing). Include regulatory pathway and target approval timeline.',
        },
        {
          heading: 'Key studies completed',
          body:    '[PLACEHOLDER] Summary of preclinical and early clinical studies, key findings, and publications. Include study design, species, endpoints, and outcomes.',
        },
        {
          heading: 'Regulatory status',
          body:    '[PLACEHOLDER] Current regulatory status across target markets (USDA, EMA CVMP, VMD, etc.). Include any breakthrough or fast-track designations received.',
        },
      ],
    },
    {
      id:      'applications',
      label:   'Veterinary applications',
      content: [
        {
          heading: 'Target species',
          body:    '[PLACEHOLDER] Species and indications being pursued, including companion animals (dogs, cats), equine, and livestock (cattle, sheep, goats).',
        },
        {
          heading: 'Indicated conditions',
          body:    '[PLACEHOLDER] Specific corneal conditions for which OcuPaws is being developed: corneal ulcers, traumatic injury, infectious keratitis, etc.',
        },
        {
          heading: 'Dosing and administration',
          body:    '[PLACEHOLDER] Proposed dosing regimen, frequency of administration, and practical guidance for veterinary professionals.',
        },
      ],
    },
  ],
}

export const evidence = {
  eyebrow: 'Evidence',
  heading: 'Evidence at a glance.',
  subtext:
    'The following is a placeholder summary of studies in development. Data will be updated as results are published and validated.',
  studies: [
    {
      type:       'Preclinical',
      title:      '[PLACEHOLDER] In Vitro Antimicrobial Efficacy Study',
      animals:    'In vitro model',
      finding:    '[PLACEHOLDER] Significant reduction in colony-forming units of key ocular pathogens vs. untreated control.',
      status:     'Completed',
      link:       null,
    },
    {
      type:       'Preclinical',
      title:      '[PLACEHOLDER] Corneal Wound Healing Study — Rabbit Model',
      animals:    'Rabbit (New Zealand White)',
      finding:    '[PLACEHOLDER] Accelerated re-epithelialisation observed at [X] hours vs. control (p<0.05).',
      status:     'Completed',
      link:       null,
    },
    {
      type:       'Preclinical',
      title:      '[PLACEHOLDER] Tolerability and Safety Assessment',
      animals:    'Canine model',
      finding:    '[PLACEHOLDER] Excellent local ocular tolerability. No significant adverse events observed at therapeutic dose.',
      status:     'Completed',
      link:       null,
    },
    {
      type:       'Clinical',
      title:      '[PLACEHOLDER] Veterinary Field Study — Canine Corneal Ulcers',
      animals:    'Dog (companion animal)',
      finding:    '[PLACEHOLDER] Pending. Enrolling Q[X] [YEAR]. Primary endpoint: time to complete ulcer resolution.',
      status:     'Planned',
      link:       null,
    },
  ],
}

export const forVets = {
  eyebrow: 'For veterinary professionals',
  heading: 'A better option for your patients.',
  subtext:
    'OcuPaws offers veterinarians a practical, science-backed alternative to conventional antibiotic eye drops—designed to improve outcomes while addressing the growing challenge of antimicrobial resistance in veterinary practice.',
  benefits: [
    {
      icon:    'TrendingUp',
      title:   'Better patient outcomes',
      body:    'Dual-action formulation that addresses both infection control and healing support simultaneously.',
    },
    {
      icon:    'CheckCircle',
      title:   'Easy to administer',
      body:    'A single drop, simple dosing regimen, with a practical delivery format suitable for in-practice use and owner home administration.',
    },
    {
      icon:    'ShieldOff',
      title:   'Reduces antibiotic burden',
      body:    'Provide effective treatment without contributing to antimicrobial resistance—an increasingly important consideration for practice and regulatory compliance.',
    },
    {
      icon:    'BookOpen',
      title:   'Evidence-based',
      body:    'Backed by preclinical data, with ongoing clinical veterinary studies. Full scientific documentation available on request.',
    },
  ],
  faq: [
    {
      q: 'What species is OcuPaws indicated for?',
      a: '[PLACEHOLDER] OcuPaws is being developed for use in companion animals (dogs and cats), equine, and livestock species. Target indications and species will be confirmed following regulatory review.',
    },
    {
      q: 'Is OcuPaws available to prescribe now?',
      a: '[PLACEHOLDER] OcuPaws is currently in [development stage]. It is not yet available for clinical use. Register your interest to receive updates on availability and early-access veterinary programmes.',
    },
    {
      q: 'How does OcuPaws compare to existing antibiotic eye drops?',
      a: '[PLACEHOLDER] Unlike conventional antibiotic eye drops, OcuPaws combines healing support with non-antibiotic infection protection. Comparative data will be shared as clinical studies are completed.',
    },
    {
      q: 'What clinical evidence supports OcuPaws?',
      a: '[PLACEHOLDER] Preclinical data demonstrates [efficacy outcomes]. Clinical field studies are planned or underway. See the Evidence section for a summary, or contact us for the full data package.',
    },
    {
      q: 'How do I access veterinary information or register for updates?',
      a: "Complete the 'Request veterinary information' form below, or email us directly. We'll get back to you promptly with our current data package and updates.",
    },
  ],
  ctaHeading: 'Request veterinary information',
}

export const forOwners = {
  eyebrow:   'For animal owners',
  heading:   "Caring for your animal's eyes.",
  subtext:
    'We understand how worrying it can be when your pet or animal has an eye problem. OcuPaws is being developed to give veterinarians—and animals—a better option.',
  disclaimer:
    'Always consult a qualified veterinary professional before using or changing any treatment for your animal. OcuPaws is not yet available for use.',
  cards: [
    {
      icon:  'Eye',
      title: 'What is OcuPaws?',
      body:  'OcuPaws is a new type of eye drop designed to support healing and protect against infection—without conventional antibiotics. It\'s being developed for use in pets and livestock.',
    },
    {
      icon:  'AlertTriangle',
      title: 'When might it be relevant?',
      body:  'OcuPaws is intended for corneal injuries and infections—including scratches, ulcers, and bacterial keratitis. If your animal has a red, cloudy, or painful eye, see your vet straight away.',
    },
    {
      icon:  'UserCheck',
      title: 'Why speak to your vet?',
      body:  'Eye conditions in animals can worsen quickly. A veterinary examination is essential to diagnose the problem, rule out more serious causes, and recommend the right treatment.',
    },
  ],
  cta: {
    label: 'Speak to your vet',
    body:  'If your animal is showing signs of an eye problem, please contact your veterinary practice for an urgent appointment.',
  },
}

export const forPharma = {
  eyebrow: 'For pharma & partners',
  heading: 'A compelling commercial and licensing opportunity.',
  subtext:
    'OcuPaws represents a differentiated platform in a growing animal-health market, with a clear regulatory pathway, unmet clinical need, and strong commercial potential.',
  pillars: [
    {
      icon:  'Globe',
      title: 'Large and growing market',
      body:  '[PLACEHOLDER] The global veterinary ophthalmic therapeutics market is valued at $[X]Bn and projected to grow at [X]% CAGR through [YEAR], driven by increased pet ownership and antimicrobial stewardship requirements.',
    },
    {
      icon:  'Lightbulb',
      title: 'Differentiated platform',
      body:  'Dual-action, non-antibiotic mechanism addresses a clear gap left by current antibiotic-only approaches. Strong IP position across formulation and mechanism.',
    },
    {
      icon:  'BarChart2',
      title: 'Development stage',
      body:  '[PLACEHOLDER] Currently at [stage]. Key milestones: [milestone 1], [milestone 2], [regulatory target]. Seeking partners for [co-development / licensing / distribution].',
    },
    {
      icon:  'Handshake',
      title: 'Partnership models',
      body:  'Open to licensing, co-development, and distribution partnerships across all target markets. Exclusive regional arrangements considered. Contact us to discuss.',
    },
  ],
  cta: {
    heading: 'Explore partnership opportunities',
    body:    "If you're interested in discussing licensing, co-development, or distribution for OcuPaws, we'd welcome a confidential conversation.",
    label:   'Get in touch',
    href:    '#contact',
  },
}

export const team = {
  eyebrow: 'About',
  heading: 'Mission-driven from the start.',
  mission:
    'OcuPaws was founded on the belief that animals deserve better eye care options—and that addressing antibiotic resistance in veterinary medicine is both a clinical and commercial imperative.',
  story:
    '[PLACEHOLDER] OcuPaws was founded in [YEAR] by [founders] following [founding story / key insight / research origin]. The company is based in [location] and is developing its lead product through [development pathway].',
  members: [
    {
      name:  '[PLACEHOLDER] Dr. Jane Smith',
      role:  'Chief Executive Officer',
      bio:   '[PLACEHOLDER] Background in veterinary ophthalmology and biotech commercialisation. Previously at [company]. [Degree] from [institution].',
      image: null,
    },
    {
      name:  '[PLACEHOLDER] Dr. John Doe',
      role:  'Chief Scientific Officer',
      bio:   '[PLACEHOLDER] 15+ years in veterinary pharmaceutical development. Led formulation programs at [company]. [PhD] from [institution].',
      image: null,
    },
    {
      name:  '[PLACEHOLDER] Sarah Johnson',
      role:  'VP, Business Development',
      bio:   '[PLACEHOLDER] Extensive experience in animal-health licensing and strategic partnerships. Previously at [company].',
      image: null,
    },
    {
      name:  '[PLACEHOLDER] Prof. Michael Chen',
      role:  'Scientific Advisor',
      bio:   '[PLACEHOLDER] Professor of Veterinary Ophthalmology at [institution]. Author of [X] peer-reviewed publications on corneal disease in animals.',
      image: null,
    },
  ],
  advisors: '[PLACEHOLDER] Scientific advisory board bios will be listed here.',
}

export const news = {
  eyebrow: 'News & updates',
  heading: 'Latest from OcuPaws.',
  articles: [
    {
      date:     '2024-11-01', // [PLACEHOLDER]
      category: 'Research',
      title:    '[PLACEHOLDER] OcuPaws Completes Preclinical Proof-of-Concept Study',
      excerpt:  '[PLACEHOLDER] Positive results from our in vitro and in vivo studies demonstrate [key finding], supporting progression to [next stage].',
      href:     '#',
    },
    {
      date:     '2024-09-15', // [PLACEHOLDER]
      category: 'Partnership',
      title:    '[PLACEHOLDER] OcuPaws Signs MOU with Leading Veterinary Research Institution',
      excerpt:  '[PLACEHOLDER] We are pleased to announce a memorandum of understanding with [institution] to support the clinical development of OcuPaws.',
      href:     '#',
    },
    {
      date:     '2024-07-20', // [PLACEHOLDER]
      category: 'Conference',
      title:    '[PLACEHOLDER] OcuPaws to Present at WSAVA Annual Congress',
      excerpt:  "[PLACEHOLDER] Our team will be presenting preliminary efficacy data at this year's World Small Animal Veterinary Association congress.",
      href:     '#',
    },
  ],
}

export const contact = {
  eyebrow: 'Contact',
  heading: 'Get in touch.',
  subtext:
    'Whether you\'re a veterinary professional, animal owner, commercial partner, or member of the press—we\'d love to hear from you.',
  paths: [
    { icon: 'Stethoscope', label: 'Veterinary professional', value: 'vet' },
    { icon: 'Heart',       label: 'Animal owner',            value: 'owner' },
    { icon: 'Briefcase',   label: 'Pharma / partner',        value: 'pharma' },
    { icon: 'Newspaper',   label: 'Media / press',           value: 'media' },
  ],
  fields: {
    name:         { label: 'Full name',              required: true },
    email:        { label: 'Email address',          required: true },
    organisation: { label: 'Organisation (optional)', required: false },
    audience:     { label: 'I am a...',              required: true },
    message:      { label: 'Message',                required: true },
    consent:      { label: 'I consent to OcuPaws contacting me about this enquiry and related updates. View our [Privacy Policy].', required: true },
  },
  successMessage: "Thank you — we'll be in touch shortly.",
}

export const footer = {
  tagline: 'One Drop. Fast Healing. Powerful Protection.',
  disclaimer:
    'OcuPaws is a product in development. Information on this website is for general informational purposes only and does not constitute veterinary, medical, or regulatory advice. OcuPaws is not yet approved for clinical use in any market. Always consult a qualified veterinary professional regarding treatment decisions for your animal.',
  links: [
    { label: 'Privacy Policy',  href: '/privacy' },
    { label: 'Terms of Use',    href: '/terms' },
    { label: 'Cookie Settings', href: '#cookie-settings' },
  ],
  copyright: `© ${new Date().getFullYear()} OcuPaws. All rights reserved.`,
}
