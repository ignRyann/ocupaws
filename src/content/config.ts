// ─────────────────────────────────────────────────────────────
//  OcuPaws — Central Content & Configuration
//  Replace placeholder values before going live.
//  Fields marked [PLACEHOLDER] require real content from client.
// ─────────────────────────────────────────────────────────────

import anton    from '../img/team/anton-packiyanathar.jpg'
import barbara  from '../img/team/barbara-ciani.jpg'
import mihriban from '../img/team/mihriban-tuna.jpg'
import pete     from '../img/team/pete-monk.jpg'
import sheffieldLogo from '../img/logos/sheffield.png'
import bbsrcLogo     from '../img/logos/bbsrc.png'
import icureLogo     from '../img/logos/icure-explore.png'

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
    { label: 'For Vets',           href: '#for-vets' },
    { label: 'For Animal Owners',  href: '#for-owners' },
    { label: 'For Pharma',         href: '#for-pharma' },
    { label: 'Science',            href: '#science' },
    { label: 'About',              href: '#about' },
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

// ─── Audience tabs (vets / owners / pharma) ──────────────────
// Content from ocupaws.com/im-a-vet/, /i-own-or-care-for-animals/ and /im-from-pharma/

interface AudiencePoint { icon: string; title: string; body: string; badge?: string }

export interface AudienceContent {
  eyebrow:    string
  heading:    string
  subtext:    string
  video:      { id: string; title: string }
  disclaimer?: string
  challenges: { heading: string; intro: string; outro?: string; points: AudiencePoint[] }
  solutions:  { heading: string; intro: string; points: AudiencePoint[] }
  // true when each challenge lines up with the solution at the same position
  paired:     boolean
  cta: {
    heading:    string
    subheading: string
    body:       string
    survey:     { label: string; href: string }
    contact:    { label: string; href: string }
  }
}

const researchSurvey = { label: 'Take our survey', href: 'https://research.typeform.com/to/BB1peXtO' }
const researchBody =
  'We’re developing OcuPaws to make eye care simpler, safer, and more effective for vets, animals, and owners. If you’re interested, take our short survey or get in touch.'

export const forVets: AudienceContent = {
  eyebrow: 'For veterinary professionals',
  heading: 'Simplify eye treatments. Improve outcomes. Reduce stress.',
  subtext:
    'OcuPaws is a dual-action, non-antibiotic ophthalmic treatment that promotes healing and prevents bacterial adhesion – without irritation, repeat applications, or added complexity.',
  video: { id: 'QaeD0D8Ux5I', title: 'OcuPaws – Pharma & Vets' },
  challenges: {
    heading: 'The challenge vets face',
    intro:   'Treating corneal ulcers and infections is often complicated. Veterinary eye care comes with a few persistent issues:',
    points: [
      { icon: 'Pill',        title: 'Multiple medications', body: 'Treating infection, pain, and healing often requires separate products – adding time and cost.' },
      { icon: 'Repeat',      title: 'Repeat dosing',        body: 'Frequent applications increase animal stress and reduce client follow-through.' },
      { icon: 'UserX',       title: 'Low compliance',       body: 'Nervous pets and overwhelmed owners often fail to stick to treatment plans.' },
      { icon: 'ShieldAlert', title: 'Resistance risk',      body: 'Overreliance on antibiotics raises long-term concerns with few new alternatives available.' },
    ],
  },
  solutions: {
    heading: 'A simpler, smarter way to treat corneal injuries and infections',
    intro:   'We are developing a dual-action, non-antibiotic eye drop that heals and protects – without irritation or repeat dosing.',
    points: [
      { icon: 'Layers',  title: 'Dual-action effect',              body: 'Promotes corneal healing and prevents bacterial adhesion – without needing to kill the bacteria directly.' },
      { icon: 'Leaf',    title: 'Non-antibiotic & gentle',         body: 'A host-targeted, non-irritating formula that can be used alone or safely alongside antibiotics.' },
      { icon: 'Droplet', title: 'Fewer applications, less stress', body: 'Minimises handling and dosing frequency – improving compliance and reducing trauma for animals and owners.' },
      { icon: 'Timer',   title: 'No washout period',               body: 'Safe for food-producing animals and allows quicker return to productivity.' },
    ],
  },
  paired: false,
  cta: {
    heading:    'Join our research network',
    subheading: 'If this sounds relevant — we want to hear from you.',
    body:       researchBody,
    survey:     researchSurvey,
    contact:    { label: 'Get in touch', href: '#contact' },
  },
}

export const forOwners: AudienceContent = {
  eyebrow: 'For animal owners',
  heading: 'Safer, simpler eye care for the animals you love and rely on.',
  subtext:
    'OcuPaws is a new, non-antibiotic eye treatment designed to heal injuries and prevent infection – with fewer applications and no irritation.',
  video: { id: 'uCmdRU2tSXs', title: 'OcuPaws – Owners' },
  disclaimer:
    'Always consult a qualified veterinary professional before using or changing any treatment for your animal. OcuPaws is not yet available for use.',
  challenges: {
    heading: 'The challenge owners face',
    intro:   'Caring for animal eye injuries is often frustrating and stressful. Whether it’s your family pet or a working animal, treating eye infections and injuries is rarely easy. Most treatments:',
    outro:   'The result? A cycle of stress, struggle, and often incomplete recovery. For many owners, it becomes a balancing act between what’s practical, what’s effective, and what’s humane.',
    points: [
      { icon: 'Repeat', title: 'Frequent applications',          body: 'Many treatments require multiple doses a day, which can be hard to manage and easy to miss.' },
      { icon: 'Frown',  title: 'Discomfort or stinging',         body: 'Some drops cause irritation or burning, making animals even more reluctant to cooperate.' },
      { icon: 'Hand',   title: 'Difficult administration',       body: 'Holding down a stressed pet or handling a restless animal isn’t just tricky – it can be distressing or even dangerous.' },
      { icon: 'Pill',   title: 'Heavy reliance on antibiotics',  body: 'Overuse of antibiotics is a growing concern, and not every case requires them. Yet, few alternatives exist.' },
    ],
  },
  solutions: {
    heading: 'A new kind of eye treatment that heals and protects – without the fuss',
    intro:   'OcuPaws is being developed as an easy-to-use, non-antibiotic eye drop that helps animals heal faster and feel better – without stinging, stress, or complicated routines.',
    points: [
      { icon: 'ShieldCheck', title: 'Heals and protects',         body: 'Supports natural healing while helping prevent eye infections from taking hold in the first place.' },
      { icon: 'Feather',     title: 'Gentle and non-stinging',    body: 'Comfortable for animals – no burning, no resistance when applying.' },
      { icon: 'Droplet',     title: 'Fewer doses, easier care',   body: 'You won’t need to apply drops constantly – making it less stressful for both you and your animal.' },
      { icon: 'PawPrint',    title: 'Safe for all animals',       body: 'Designed for use in pets and livestock – with no washout period needed for food-producing animals.' },
    ],
  },
  paired: false,
  cta: {
    heading:    'Register your interest',
    subheading: 'If this sounds relevant — we want to hear from you.',
    body:       researchBody,
    survey:     researchSurvey,
    contact:    { label: 'Get in touch', href: '#contact' },
  },
}

export const forPharma: AudienceContent = {
  eyebrow: 'For pharma & partners',
  heading: 'A new veterinary eye therapy with a novel mechanism of action.',
  subtext:
    'OcuPaws is a dual-action, host-targeted eye treatment for animal infections and injuries, antibiotic-free, IP-protected, and ready to de-risk early investment.',
  video: { id: 'QaeD0D8Ux5I', title: 'OcuPaws – Pharma & Vets' },
  challenges: {
    heading: 'What’s missing in the current market',
    intro:   'Limited innovation in the veterinary ophthalmology space. Despite growing demand for safer, simpler treatment options:',
    points: [
      { icon: 'Copy',          title: 'Few differentiated products', body: 'Most available options are off-patent or generic, offering limited clinical or commercial distinction.' },
      { icon: 'TrendingDown',  title: 'Stagnant R&D pipeline',       body: 'Antibiotic innovation in animal health has slowed, leaving few new tools to address AMR challenges.' },
      { icon: 'Unlock',        title: 'Weak IP protection',          body: 'Lack of strong, defensible IP limits exclusivity and long-term commercial value.' },
      { icon: 'AlertTriangle', title: 'High development risk',       body: 'Bringing new compounds to market is costly and time-intensive, with limited early-stage validation in this space.' },
    ],
  },
  solutions: {
    heading: 'A differentiated, de-risked asset for veterinary ophthalmology',
    intro:   'OcuPaws is being developed as a novel, dual-action, non-antibiotic treatment for animal eye infections – with built-in clinical, commercial, and strategic advantages:',
    // Ordered to answer the market gap at the same position
    points: [
      { icon: 'Target',       title: 'Novel mechanism of action', body: 'Targets the host to prevent bacterial adhesion and promote healing – without relying on antibiotic killing.' },
      { icon: 'Shuffle',      title: 'Commercial flexibility',    body: 'Suitable for use in pets or livestock, alone or alongside antibiotics – with clear relevance to AMR strategy and market demand.' },
      { icon: 'ShieldCheck',  title: 'Strong IP position',        body: 'Protected by composition-of-matter and method-of-use claims, offering potential for exclusivity in a low-competition space.' },
      { icon: 'FlaskConical', title: 'Early validation complete', body: 'Lead compound identified with TRL 4 for ophthalmic use – reducing technical risk at the licensing stage.', badge: 'TRL 4' },
    ],
  },
  paired: true,
  cta: {
    heading:    'Join our research network',
    subheading: 'If this sounds relevant — we want to hear from you.',
    body:       researchBody,
    survey:     researchSurvey,
    contact:    { label: 'Get in touch', href: '#contact' },
  },
}

// Source: ocupaws.com/about-us/
export const about = {
  eyebrow: 'Who we are',
  heading: 'About us',
  logosHeading: 'Supported by',
  // height: rendered logo height in px — tuned so the marks look balanced side by side
  logos: [
    { src: sheffieldLogo, alt: 'University of Sheffield',                                   height: 48 },
    { src: bbsrcLogo,     alt: 'UKRI Biotechnology and Biological Sciences Research Council', height: 40 },
    { src: icureLogo,     alt: 'UKRI Innovate UK and ICURe Explore',                        height: 44 },
  ],
  paragraphs: [
    'OcuPaws is a research group from the University of Sheffield, currently taking part in the BBSRC ICURe Explore programme to evaluate the commercial potential of a novel veterinary eye treatment.',
    'Our mission is to develop a simpler, safer, and more effective way to treat eye infections and injuries in animals. The OcuPaws solution is a dual-action, non-antibiotic eye drop that supports healing and prevents bacterial adhesion, without irritation or the need for frequent applications.',
    'We’re engaging with vets, pet owners, livestock professionals, and the pharmaceutical industry to ensure our solution meets real-world needs. This work is part of our commitment to advancing animal health through practical, science-led innovation.',
  ],
  membersHeading: 'The people behind OcuPaws',
  // linkedin: add each profile URL when available — cards without one aren't clickable
  members: [
    { name: 'Dr. Barbara Ciani',    role: 'Principal Scientific Advisor', image: barbara,  linkedin: null as string | null },
    { name: 'Dr. Mihriban Tuna',    role: 'Business Advisor',             image: mihriban, linkedin: null as string | null },
    { name: 'Dr. Joe Gaunt',        role: 'Technology Transfer Officer',  image: null,     linkedin: null as string | null },
    { name: 'Prof. Pete Monk',      role: 'Principal Scientific Advisor', image: pete,     linkedin: null as string | null },
    { name: 'Anton Packiyanathar',  role: 'Entrepreneurial Lead',         image: anton,    linkedin: null as string | null },
  ],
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
