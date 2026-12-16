// PPC landing pages — one per primary service. Copy is drawn from the firm's existing site content.
// URLs: /lp/<slug>/  (noindex, no main navigation, one conversion goal: call or form)

export type Landing = {
  slug: string;
  area: string; // data area key (for attorneys / FAQs)
  formArea: string; // value sent with the lead
  seoTitle: string;
  eyebrow: string;
  headline: string;
  sub: string;
  bullets: string[];
  heroImage: { src: string; alt: string };
  pains: { title: string; text: string }[];
  painsTitle: string;
  services: { title: string; text: string }[];
  why: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  attorneys: string[];
  faqArea?: string;
  ctaTitle: string;
};

const steps = [
  { title: 'Call or send the form', text: 'Reach our intake team at (901) 388-5805 or complete the short form. We’ll follow up quickly.' },
  { title: 'Case evaluation', text: 'We listen first. Tell us what’s happening and what matters most to you, and we’ll explain your options in plain language.' },
  { title: 'A clear plan forward', text: 'We build a strategy around your goals and guide you through every step, so you always know what comes next.' },
];

export const LANDINGS: Landing[] = [
  {
    slug: 'family-law',
    area: 'family-law',
    formArea: 'Family Law',
    seoTitle: 'Memphis Family Law & Divorce Attorneys',
    eyebrow: 'Memphis & Bartlett Family Law Attorneys',
    headline: 'Divorce, Custody & Family Law Help — Protect What Matters Most',
    sub: 'Family law matters are about more than legal paperwork — they’re about protecting your future and the people you care about most. We help you create a clear path forward.',
    bullets: ['Divorce — contested & uncontested', 'Child custody, visitation & child support', 'Alimony, prenups, adoption & orders of protection'],
    heroImage: { src: '/wp-content/uploads/2023/12/30.png', alt: 'divorce' },
    painsTitle: 'Worried about what comes next?',
    pains: [
      { title: '“Will I still play a significant role in my children’s lives?”', text: 'We work to create a parenting plan that keeps your child’s best interests front and center while protecting your rights as a parent.' },
      { title: '“How will a divorce impact my financial well-being?”', text: 'Tennessee divides marital property equitably — fairly, though not necessarily equally. We fight for a fair settlement and protect your future.' },
      { title: '“What if my spouse won’t cooperate?”', text: 'From absent spouses to a spouse who refuses to pay temporary support, there are legal remedies available — and we know how to use them.' },
    ],
    services: [
      { title: 'Divorce', text: 'Whether your divorce is contested or uncontested, we guide you through every step and protect your rights and future.' },
      { title: 'Child Custody & Visitation', text: 'Parenting plans that put your child first and protect your time with them.' },
      { title: 'Child Support & Modifications', text: 'Fair, accurate support calculations — and changes when life changes.' },
      { title: 'Alimony', text: 'Securing a fair spousal-support arrangement after divorce.' },
      { title: 'Divorce Mediation', text: 'A faster, less adversarial path to agreement when it’s right for your family.' },
      { title: 'Orders of Protection', text: 'If you’re facing a dangerous situation, we take swift action to help keep you and your loved ones safe.' },
    ],
    why: [
      { title: 'We bring clarity to confusion', text: 'We explain your rights and options in plain language so you can make confident decisions.' },
      { title: 'Compassionate representation', text: 'Divorce is not just a legal issue but an emotional one. We provide compassionate, personalized representation.' },
      { title: 'Client-centered approach', text: 'We prioritize clear communication, keeping you informed and involved at every step.' },
    ],
    steps,
    attorneys: ['curtis-a-runger', 'jonathan-e-collins', 'josh-a-wallis'],
    faqArea: 'family-law',
    ctaTitle: 'Talk to a Memphis family law attorney today',
  },
  {
    slug: 'estate-planning',
    area: 'estate-planning',
    formArea: 'Estate Planning',
    seoTitle: 'Memphis Estate Planning Attorneys — Wills & Trusts',
    eyebrow: 'Memphis Estate Planning Attorneys',
    headline: 'Wills, Trusts & Estate Plans That Protect Your Family',
    sub: 'Estate planning is really about one thing: making sure your wishes are honored and your loved ones are taken care of. Without a plan, the people you care about could be left guessing.',
    bullets: ['Wills & revocable living trusts', 'Durable powers of attorney & living wills', 'Special needs, irrevocable & business-owner planning'],
    heroImage: { src: '/wp-content/uploads/2026/01/Mixed-Race-couple-looking-at-documents.jpg', alt: 'couple reviewing estate planning documents' },
    painsTitle: 'A solid estate plan lets you:',
    pains: [
      { title: 'Keep control of your assets', text: 'Ensure your assets are distributed according to your wishes — and help your family avoid costly probate.' },
      { title: 'Protect the people you love', text: 'Appoint guardians for minor children and avoid family conflicts over your estate.' },
      { title: 'Plan for the unexpected', text: 'Name who makes financial and medical decisions for you if you become incapacitated.' },
    ],
    services: [
      { title: 'Will Preparation', text: 'Outline how your property is distributed and name guardians for minor children.' },
      { title: 'Revocable Living Trusts', text: 'Transfer assets to beneficiaries without going through probate, with more control over timing.' },
      { title: 'Durable Power of Attorney', text: 'Choose someone you trust to handle your financial matters if you can’t.' },
      { title: 'Living Wills', text: 'Put your wishes for medical treatment in writing.' },
      { title: 'Special Needs & Irrevocable Trusts', text: 'Advanced tools to protect benefits, assets and loved ones with unique needs.' },
      { title: 'Estate Planning for Business Owners', text: 'Plans that protect both your family and the business you’ve built.' },
    ],
    why: [
      { title: 'We’ve seen what happens without a plan', text: 'Our attorneys serve as personal representatives on probate estates and trustees on trusts — experience that shapes every plan we design.' },
      { title: 'Plans built around your life', text: 'Not just documents. A roadmap designed so your wishes are honored and your loved ones are protected.' },
      { title: 'Peace of mind', text: 'It’s not just about paperwork; it’s peace of mind for you and your loved ones.' },
    ],
    steps,
    attorneys: ['curtis-a-runger', 'matthew-a-rhoads', 'campbell-h-lewis', 'sarah-e-schnautz'],
    faqArea: 'estate-planning',
    ctaTitle: 'Start your estate plan with a Memphis attorney',
  },
  {
    slug: 'probate',
    area: 'probate-law',
    formArea: 'Probate & Estate Administration',
    seoTitle: 'Memphis Probate Lawyers — Estate Administration',
    eyebrow: 'Memphis Probate Lawyers',
    headline: 'Lost a Loved One? We’ll Guide You Through Probate, Step by Step',
    sub: 'Trying to manage an estate is overwhelming when you are still grieving. We make probate as seamless as possible, so you can focus on honoring your loved one’s legacy.',
    bullets: ['Probating a will & intestate estates', 'Executor / administrator guidance', 'Trust administration, will contests & conservatorships'],
    heroImage: { src: '/wp-content/uploads/2025/03/69.png', alt: 'probate law' },
    painsTitle: 'Wondering “where do I even start?”',
    pains: [
      { title: 'Confusing court requirements', text: 'In Tennessee, probate is overseen by specialized courts. We file the essential documents and handle the deadlines.' },
      { title: 'Debts, creditors and taxes', text: 'We help executors and administrators inventory assets, pay debts properly and navigate estate tax questions.' },
      { title: 'Family disagreements', text: 'Without proper steps, disputes arise. We handle will contests and disagreements among beneficiaries.' },
    ],
    services: [
      { title: 'Probating a Will', text: 'Validating the Will and getting the executor appointed.' },
      { title: 'Intestate Estate Administration', text: 'When there’s no Will, we guide the administrator through Tennessee law.' },
      { title: 'Trust Administration', text: 'Helping trustees carry out their duties correctly.' },
      { title: 'Will Contests', text: 'Representing families when a Will’s validity is in question.' },
      { title: 'Trust Litigation', text: 'Resolving disputes involving trusts and trustees.' },
      { title: 'Conservatorships', text: 'Protecting loved ones who can no longer manage their own affairs.' },
    ],
    why: [
      { title: 'Experienced fiduciaries', text: 'Our attorneys serve as personal representatives and trustees themselves — we know the process from the inside.' },
      { title: 'Clear, step-by-step guidance', text: 'We provide clear guidance and full support during every step of the process.' },
      { title: 'Respect for your loved one', text: 'We ensure your loved one’s wishes are honored with the respect and attention they deserve.' },
    ],
    steps,
    attorneys: ['curtis-a-runger', 'matthew-a-rhoads', 'campbell-h-lewis', 'sarah-e-schnautz'],
    faqArea: 'probate-law',
    ctaTitle: 'Get help with probate from a Memphis attorney',
  },
  {
    slug: 'elder-law',
    area: 'elder-law',
    formArea: 'Elder Law / Medicaid Planning',
    seoTitle: 'Memphis Elder Law & Medicaid Planning Attorneys',
    eyebrow: 'Memphis Elder Law & Medicaid Planning',
    headline: 'Plan for Long-Term Care Without Losing Everything You’ve Built',
    sub: 'We help seniors and their families plan for nursing home and extended care, qualify for government aid programs, and protect their rights and assets.',
    bullets: ['Medicaid planning & Qualified Income Trusts (QITs)', 'Nursing home & extended medical care planning', 'Veterans benefits planning'],
    heroImage: { src: '/wp-content/uploads/2023/12/36.png', alt: 'elder law' },
    painsTitle: 'Facing hard questions about aging?',
    pains: [
      { title: 'The cost of long-term care', text: 'Many adults will need long-term care at home, in assisted living or in a nursing home. Planning ahead helps protect your financial stability.' },
      { title: 'Medicaid eligibility', text: 'We help set up Qualified Income Trusts and other strategies so you can secure the care you need.' },
      { title: 'Who decides if you can’t?', text: 'Choosing a power of attorney or conservator now gives your family security and peace of mind later.' },
    ],
    services: [
      { title: 'Medicaid Planning', text: 'Integrating Medicaid planning into your estate plan to cover future care expenses.' },
      { title: 'Qualified Income Trusts', text: 'Setting up QITs to help with Medicaid eligibility in Tennessee.' },
      { title: 'Nursing Home & Extended Care', text: 'Planning for long-term care needs before a crisis hits.' },
      { title: 'Veterans Benefits Planning', text: 'Helping veterans and surviving spouses access the benefits they’ve earned.' },
      { title: 'Powers of Attorney', text: 'Durable powers of attorney for finances and healthcare.' },
      { title: 'Conservatorships', text: 'Protecting loved ones who can no longer manage their own affairs.' },
    ],
    why: [
      { title: 'Comprehensive planning', text: 'We address how your assets will be managed and distributed — and how future care will be paid for.' },
      { title: 'Protecting seniors’ rights', text: 'We help seniors protect their rights and enjoy the happy, healthy life they deserve.' },
      { title: 'Support for the whole family', text: 'We work closely with you and your loved ones so everyone understands the plan.' },
    ],
    steps,
    attorneys: ['curtis-a-runger', 'matthew-a-rhoads'],
    faqArea: 'estate-planning',
    ctaTitle: 'Talk to a Memphis elder law attorney',
  },
  {
    slug: 'business-law',
    area: 'business-law',
    formArea: 'Business Law',
    seoTitle: 'Memphis Business Law Attorneys',
    eyebrow: 'Memphis Business Law Attorneys',
    headline: 'Your Business Deserves a Legal Partner Who Understands the Stakes',
    sub: 'From the first moment your business is formed until the day it ceases operations, we’re there with advice you can act on — so you can focus on growing your business.',
    bullets: ['Business formation, LLCs & corporations', 'Contracts, buy-sell agreements & partnerships', 'Succession planning, disputes & dissolution'],
    heroImage: { src: '/wp-content/uploads/2025/03/hiveboxx-PoYLhkIhIic-unsplash-scaled.jpg', alt: 'business law' },
    painsTitle: 'Every business can benefit from good counsel',
    pains: [
      { title: 'Starting the right way', text: 'Choosing and filing the right Tennessee entity sets your business up to grow — and protects you personally.' },
      { title: 'Contracts that hold up', text: 'Well-drafted commercial contracts and buy-sell agreements prevent costly disputes later.' },
      { title: 'Planning for what’s next', text: 'Succession plans, partner disputes and dissolutions handled with experience and care.' },
    ],
    services: [
      { title: 'Start-Up & New Business Counsel', text: 'Legal support for founders getting off the ground.' },
      { title: 'Business Formation', text: 'Choosing and filing the right Tennessee entity — LLCs, corporations and partnerships.' },
      { title: 'Commercial Contract Drafting', text: 'Clear contracts that protect your interests.' },
      { title: 'Buy and Sell Agreements', text: 'Planning for ownership changes before they happen.' },
      { title: 'Business Succession Planning', text: 'Protecting the business you’ve built for the next generation.' },
      { title: 'Partnership Disputes & Dissolution', text: 'Resolving disputes and winding down when it’s time.' },
    ],
    why: [
      { title: 'A partner, not just a lawyer', text: 'We make sure every legal detail supports the success and growth of your enterprise.' },
      { title: 'Litigation & transactional experience', text: 'Our attorneys have handled business disputes and negotiated deals for businesses of all sizes.' },
      { title: 'Focus on your business', text: 'Our job is to make sure your business is protected, so your focus can remain on your clients.' },
    ],
    steps,
    attorneys: ['curtis-a-runger', 'jim-hivner'],
    ctaTitle: 'Talk to a Memphis business attorney',
  },
];
