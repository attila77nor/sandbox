/* All the content of the new site, as data. Facts come from the current analytika.no (read November 2026: the pages and the data behind them);
   the wording is new (PRODUCT.md: the old text is a source of facts only). Nothing is invented: no customer is named, no number is made up.
   People are shown as equals, without titles (PRODUCT.md and Atle's answer of 1 December 2026). Pronouns are avoided in the biographies,
   because the sources do not all state them. */
import { figActuary, figPricing, figData, figConsulting, galton } from './figs.mjs';

export const SITE = {
  name: 'Analytika',
  legal: 'Analytika AS',
  origin: 'https://www.analytika.no',
  mail: 'info@analytika.no',
  address: ['Parkveien 41B', '0258 Oslo', 'Norway'],
  lang: 'en',
};

/* the five areas: each one is a page colour, a figure and a page */
export const AREAS = [
  {
    id: 'actuary', slug: 'actuary', name: 'Actuary', short: 'Actuarial work, risk and compliance.',
    colour: { bg: '#1E3363', ink: '#F4F7FB', blue: '#1B92D0', deep: '#7FB8DD' }, tile: '#1E3363',
    card: { bg: '#1E3363', fg: '#F8FAFD', acc: '#F2B6C6' }, fig: figActuary(),
    line: 'Actuaries and compliance specialists who have run parts of an insurer.',
    lead: 'Actuarial work, risk management and compliance, done by people who have sat on the other side of the table: a CFO, a head of underwriting, a head of an actuarial function.',
    body: [
      'The work is the actuarial core of an insurer: reserves and technical provisions, capital modelling, Solvency II, model validation, and the documents that show it was done properly. Some clients ask Analytika to do the work, some to check it, and some to take over a function as an outsourcing provider.',
      'Risk and compliance come with it, because they rarely stand alone. The same people can read a reserving method and the regulation it has to satisfy.',
    ],
    does: ['Risk management', 'Compliance assurance', 'Actuarial services', 'Outsourcing provider'],
    contacts: ['lars-aga-reisaeter', 'sindre-ones'],
    roles: ['compliance-expert', 'life-insurance-actuary'],
  },
  {
    id: 'pricing', slug: 'pricing', name: 'Pricing', short: 'Tariffs, pricing tools and models.',
    colour: { bg: '#1B92D0', ink: '#000000', blue: '#FFFFFF', deep: '#1E3363' }, tile: '#1B92D0',
    card: { bg: '#EEEEEE', fg: '#0B1428', acc: '#1B92D0' }, fig: figPricing(),
    line: 'A pricing team that has set tariffs inside an insurer.',
    lead: 'Advanced tariffs, the tools that run them, and models for the business problems that do not fit a standard method.',
    body: [
      'Pricing is where an insurer earns or loses its margin, and the work is part statistics and part judgement. The team has set tariffs from the inside: modelling risk premiums, building cost and profitability models, and finding the special risks that a tariff has to carry.',
      'It also builds the tools around the models, because a tariff that cannot be run, tested and changed is only a report.',
    ],
    does: ['Advanced tariff development', 'Development of pricing tools', 'Complex modelling of business problems', 'Analytical problem solving'],
    contacts: ['are-flataker-viken'],
    roles: ['pricing-actuary'],
  },
  {
    id: 'data-platforms', slug: 'data-platforms', name: 'Data platforms', short: 'Warehouses, pipelines and analytics.',
    colour: { bg: '#B9C4CF', ink: '#000000', blue: '#1B92D0', deep: '#036194' }, tile: '#B9C4CF',
    card: { bg: '#DCEBF8', fg: '#0B1428', acc: '#036194' }, fig: figData(),
    line: 'Data engineers and data scientists who also know insurance.',
    lead: 'Data warehouses, business intelligence, machine learning and advanced analytics, from people who know the pipes and the policies.',
    body: [
      'An insurer has data in more places than it has people who can read it. This team builds the warehouses and pipelines that bring it together, the reporting on top, and the models that learn from it.',
      'The people are engineers and data scientists with years inside insurance software and insurance data. Nobody has to translate between the technical side and the business side, because the same person speaks both.',
    ],
    does: ['Data warehouses', 'Business intelligence', 'Machine learning', 'Advanced analytics'],
    contacts: ['eigminas-dagys'],
    roles: [],
  },
  {
    id: 'consulting', slug: 'consulting', name: 'Consulting', short: 'Programmes, projects and delivery.',
    colour: { bg: '#F2B6C6', ink: '#000000', blue: '#1B92D0', deep: '#036194' }, tile: '#F2B6C6',
    card: { bg: '#F5D3DD', fg: '#0B1428', acc: '#1E3363' }, fig: figConsulting(),
    line: 'Consultants and project managers who know the core processes from the inside.',
    lead: 'Programme and project management, vendor selection, core systems and quality assurance, by people who finish what they start.',
    body: [
      'Replacing a core system is among the biggest projects an insurer ever runs. The consultants have been through it: as project managers, as lead for the data migration, as the one in charge of the IT organisation. They know the chain from coverage and pricing to claims and the general ledger.',
      'The same experience goes into choosing a vendor, setting up a programme, and checking that a project already under way is still on course.',
    ],
    does: ['Programme and project management', 'Vendor selection', 'Core systems', 'Project quality assurance'],
    contacts: ['eivind-borg', 'atle-melve'],
    roles: [],
  },
  {
    id: 'business-development', slug: 'business-development', name: 'Business development', short: 'New ideas, funded and built.',
    colour: { bg: '#5A3424', ink: '#F6EADD', blue: '#1B92D0', deep: '#F2B6C6' }, tile: '#5A3424',
    card: { bg: '#E8EEF2', fg: '#0B1428', acc: '#D9547D' }, fig: galton('RLRLRL', 'B'),
    line: 'Analytika Ventures: the ideas of our own people, funded and built.',
    lead: 'Business development and investment are part of the firm, not a side project. The ideas come from the people who work here.',
    body: [
      'Analytika has taken part in successes and in failures, as investor and as entrepreneur. Over the years the weight has moved towards its own ideas and its own start-ups.',
      'The rule is simple. Anyone at Analytika can bring a business idea, and if the firm believes in it, the firm funds it. Analytika Ventures is the name of that work, and its products are Indie, N Models, Triangles and AI.',
    ],
    does: ['Business development', 'Investment', 'Start-ups from inside the firm', 'Funding of our own people’s ideas'],
    contacts: ['atle-melve', 'lars-aga-reisaeter'],
    roles: ['new-business-lead'],
  },
];

/* the four products of Analytika Ventures (no descriptions yet: PRODUCT.md, "to come") */
export const PRODUCTS = [
  { id: 'indie', name: 'Indie', fig: galton('RLRLRL', 'P0'), card: { bg: '#0B1428', fg: '#F8FAFD', acc: '#1B92D0' } },
  { id: 'n-models', name: 'N Models', fig: galton('RRLLRL', 'P1'), card: { bg: '#5A3424', fg: '#F6EADD', acc: '#F2B6C6' } },
  { id: 'triangles', name: 'Triangles', fig: galton('LRLRLR', 'P2'), card: { bg: '#DCEBF8', fg: '#0B1428', acc: '#036194' } },
  { id: 'ai', name: 'AI', fig: galton('LLRRLR', 'P3'), card: { bg: '#F7D6E0', fg: '#0B1428', acc: '#1E3363' } },
];

/* the 21 people, as equals (alphabetical, as on the current site). areas: only where the background clearly says so */
export const PEOPLE = [
  { name: 'Are Flataker Viken', slug: 'are-flataker-viken', mail: 'are@analytika.no', areas: ['pricing'],
    blurb: 'Formerly senior pricing actuary at Gjensidige.',
    bio: ['Formerly senior pricing actuary at Gjensidige Forsikring. Wide experience of pricing: modelling risk premiums, building cost and profitability models, and identifying special risks.'] },
  { name: 'Arturas Mecuta', slug: 'arturas-mecuta', mail: 'arturas@analytika.no', areas: ['consulting'],
    blurb: 'Global IT projects for insurers since 2008, specialising in TIA Enterprise.',
    bio: ['Has led global IT projects for insurers since 2008, specialising in the TIA Enterprise solution. Has worked with leading insurers around the world, and combines deep technical knowledge with leadership that gets results delivered.'] },
  { name: 'Atle Melve', slug: 'atle-melve', mail: 'atle@analytika.no', areas: ['consulting', 'business-development'],
    blurb: 'Twenty years of consulting and line management in insurance, finance and telecom.',
    bio: ['More than twenty years of consulting and line management in insurance, financial services and telecom.', 'The last seven to eight years have been mostly about core system replacement, claims management, migration to the cloud, procurement, outsourcing, IT management and compliance.'] },
  { name: 'Bård Støve', slug: 'bard-stove', mail: 'bard@analytika.no', areas: ['actuary', 'pricing'],
    blurb: 'Qualified actuary and professor of statistics at the University of Bergen.',
    bio: ['Qualified actuary and professor of statistics at the University of Bergen.', 'Experience as an actuarial consultant, above all in reserving, and as head of an actuarial function, in pricing, in capital modelling and in Solvency II, alongside research.'] },
  { name: 'Bendik Bull', slug: 'bendik-bull', mail: 'bendik@analytika.no', areas: ['pricing'],
    blurb: 'Ten years at Gjensidige as senior pricing actuary and senior analyst.',
    bio: ['Ten years at Gjensidige Forsikring as senior pricing actuary and senior analyst.', 'The experience runs from advanced risk premium and CRM modelling to cost and profitability analysis and project management.'] },
  { name: 'Eigminas Dagys', slug: 'eigminas-dagys', mail: 'eigminas@analytika.no', areas: ['data-platforms'],
    blurb: 'More than ten years in insurance software, from core systems to BI.',
    bio: ['More than a decade in insurance software: as core system implementation consultant (Tia), R&D engineer, scrum master and Tia BI solution owner.', 'Broad experience of software development, data engineering, team leadership and product ownership.'] },
  { name: 'Eivind Borg', slug: 'eivind-borg', mail: 'eivind@analytika.no', areas: ['consulting'],
    blurb: 'Former senior vice president at DNB, and consultant at BearingPoint and Steria.',
    bio: ['Former senior vice president at DNB, and management consultant at BearingPoint and Steria. A long record in the financial industry, as consultant and as SVP at DNB IT.', 'The last few years mostly payment solutions and DNB’s international IT operations, with international experience as Head of IT for DNB London. Before joining Analytika, also worked on the core insurance system replacement at DNB.'] },
  { name: 'Ellen Skrimstad', slug: 'ellen-skrimstad', mail: 'ellen@analytika.no', areas: ['data-platforms'],
    blurb: 'Master’s in applied mathematics and statistics from NTNU; data scientist.',
    bio: ['Master’s degree in applied mathematics, specialising in statistics, from NTNU. Has worked as a data scientist, with a firm foundation in statistical modelling.', 'Keen to apply the theory in projects with complex data analysis and mathematical modelling, and to gain more practical experience while doing it.'] },
  { name: 'Fredrik Bergflødt', slug: 'fredrik-bergflodt', mail: 'fredrik@analytika.no', areas: ['consulting'],
    blurb: 'Project and development manager, from core systems to AI in insurance.',
    bio: ['Project manager and development manager on a wide range of IT projects: migration and implementation of core insurance systems and data warehouses, and the use of artificial intelligence in insurance.', 'More than five years at Accenture before joining Analytika in 2019, mostly on IT and innovation projects for Norwegian and Nordic banks and insurers. Master’s degree in nanotechnology and entrepreneurship from NTNU, and at home where technology meets business.'] },
  { name: 'Harald Hasner', slug: 'harald-hasner', mail: 'harald@analytika.no', areas: ['actuary'],
    blurb: 'More than 25 years in asset management and insurance; Solvency II.',
    bio: ['More than 25 years in a range of roles across asset management and insurance, more than a decade of it deep in Solvency II processes.', 'Holds a Certified European Financial Analyst (CEFA) diploma and a master’s degree in business.'] },
  { name: 'Håvard Vilming', slug: 'havard-vilming', mail: 'havard@analytika.no', areas: ['actuary', 'data-platforms'],
    blurb: 'Quantitative risk management and actuarial topics, with machine learning.',
    bio: ['Works mostly with quantitative risk management and actuarial topics. Has built advanced financial risk models for insurance, banking and the oil industry, and has a background in data science with machine learning and advanced analytics.', 'Master’s degree in Mathematics of Finance from Columbia University, a bachelor’s degree in economics and business administration from NHH, and one in computational science and mathematics from UiO.'] },
  { name: 'Kjell Andreas Solberg', slug: 'kjell-andreas-solberg', mail: 'kjell.andreas.solberg@analytika.no', areas: ['data-platforms'],
    blurb: 'Fifteen years of system development and statistical analysis; machine learning and AI.',
    bio: ['Fifteen years in system development and statistical analysis, with solid knowledge of software architecture, machine learning and AI. Has worked as a full-stack developer in the IT industry and as an analyst in insurance, applying statistical models and machine learning.', 'Two master’s degrees and a wide knowledge of mathematics, statistics and computer science make it quick to find the theory that fits a problem. Takes personal responsibility for the end product and works patiently, and for the long term, until a task is done.'] },
  { name: 'Lars Aga Reisæter', slug: 'lars-aga-reisaeter', mail: 'lars@analytika.no', areas: ['actuary', 'business-development'],
    blurb: 'Former CFO and actuarial consultant; Solvency II, M&A and investment.',
    bio: ['Former CFO and actuarial consultant, with a background that covers most of what it takes to run an insurance company. Experience of Solvency II implementation projects, M&A, investment processes and actuarial analysis.', 'The last couple of years: management for hire (CFO, CRO and similar), and analytics and consulting projects for insurers.'] },
  { name: 'Laura Dage', slug: 'laura-dage', mail: 'laura@analytika.no', areas: ['data-platforms'],
    blurb: 'Insurance core system consultant since 2006; a key contributor to TIA BI.',
    bio: ['Consultant on insurance core systems since 2006, working with many insurers. A key contributor to the creation of TIA BI, the data analytics solution for the TIA insurance system.'] },
  { name: 'Martin Osvik', slug: 'martin-osvik', mail: 'martin@analytika.no', areas: ['consulting', 'data-platforms'],
    blurb: 'More than twenty years at Storebrand and If; data migration in a core system replacement.',
    bio: ['More than twenty years in insurance, at Storebrand and If, across most processes, with the main focus on core systems, data warehouse and accounting. Has completed a core insurance system replacement as lead data migration specialist.', 'Knows the chain from the creation of the coverage, through pricing, sales and claims, to the general ledger and financial reporting, which gives a rare view of how the core processes fit together.'] },
  { name: 'Sandra Brännstam', slug: 'sandra-brannstam', mail: 'sandra@analytika.no', areas: ['actuary'],
    blurb: 'Qualified actuary: model validation, reserve adequacy and compliance.',
    bio: ['Qualified actuary, specialised in actuarial work and data analysis. Wide consulting experience and deep knowledge of actuarial processes, analytics and regulatory requirements, from projects on model validation, adequacy of reserves, reasonableness of methods and assumptions, compliance of governing documents and internal processes, and independent recalculation of technical provisions.', 'Background from EY, Klarna and FCG: assessing reserves for life and non-life insurers, model risk frameworks, validation of consumer credit models, and building up an actuarial offering for an insurance department in Norway.'] },
  { name: 'Sindre Ones', slug: 'sindre-ones', mail: 'sindre@analytika.no', areas: ['actuary', 'pricing'],
    blurb: 'Formerly head of underwriting at Codan; qualified actuary.',
    bio: ['Formerly head of underwriting at Codan. Qualified actuary with experience from most of the technical side of insurance: pricing, underwriting, reserving, reinsurance, capital modelling, financial analysis and Solvency II.'] },
  { name: 'Tom Milenin', slug: 'tom-milenin', mail: 'tom@analytika.no', areas: ['data-platforms', 'pricing'],
    blurb: 'Software engineer for machine learning systems and pricing infrastructure.',
    bio: ['Software engineer specialising in machine learning systems, across software development, cloud infrastructure, MLOps, data engineering and statistical modelling.', 'Long focused on building predictive modelling infrastructure for insurance pricing, and on designing machine learning solutions end to end while keeping business, IT and analytics working together.'] },
  { name: 'Vytautas Audzijonis', slug: 'vytautas-audzijonis', mail: 'vytautas@analytika.no', areas: ['data-platforms'],
    blurb: 'Senior data engineer with more than ten years in banking and insurance.',
    bio: ['Senior data engineer with more than ten years in banking, insurance and other industries, specialising in data warehouses, data pipelines and integrations. Comfortable with a wide range of databases and ETL tools.', 'Designs data architecture end to end, so that analytics, reporting and business insight work across complex environments.'] },
  { name: 'Thuvaragi Saravani', slug: 'thuvaragi-saravani', mail: 'thuvaragi@analytika.no', areas: ['actuary'],
    blurb: 'Actuary; joined in 2026. Reserving and solvency calculations.',
    bio: ['Joined Analytika in 2026. Actuarial degree from the University of Bergen, with experience mainly in reserving and solvency calculations.'] },
  { name: 'Pernille Kiil', slug: 'pernille-kiil', mail: 'pernille@analytika.no', areas: ['actuary'],
    blurb: 'Qualified actuary; Solvency II and capital modelling in non-life.',
    bio: ['Qualified actuary with a master’s degree from the University of Bergen. Four and a half years in risk management and Solvency II in non-life insurance, on capital modelling, regulatory reporting and putting risk frameworks into practice.', 'Earlier consulting experience in IT, with hands-on work in programming and data processes.'] },
];

/* the four collaboration partners (not employees; they stand apart) */
export const PARTNERS = [
  { name: 'Per August Moen', slug: 'per-august-moen', mail: 'peraugust@analytika.no',
    blurb: 'Researcher in statistics and data science at the University of Oslo.',
    bio: ['Researcher in the Section for Statistics and Data Science at the Department of Mathematics, University of Oslo. Broad expertise in advanced statistical modelling, machine learning and econometrics, and in software development and high-performance computing for large datasets.', 'The research focuses on methods for real-time change and anomaly detection.'] },
  { name: 'Sven Haadem', slug: 'sven-haadem', mail: 'sven@analytika.no',
    blurb: 'Machine learning, applied and theoretical; PhD and two master’s degrees.',
    bio: ['Wide experience of machine learning, applied and theoretical. In recent years has helped several start-ups with strategy and product development, and has spent much of the time on banking and finance: risk models, Basel reporting and AML, among other things.', 'A strong academic base: a PhD in machine learning and two master’s degrees, in IT and in mathematics.'] },
  { name: 'Rebecca Scholten', slug: 'rebecca-scholten', mail: 'rebecca@analytika.no',
    blurb: 'Sustainability and the CSRD; former head of sustainability at EY.',
    bio: ['Academic business researcher who develops practical tools for companies that have to implement the CSRD, for example for stakeholder dialogues and climate transition plans. Wide experience of sustainability accounting and reporting, sustainability strategy, science-based targets, climate risks and opportunities, and compliance, including the Norwegian FSA’s sustainability requirements, GRI reporting and the CSRD.', 'Former senior sustainable business executive in the insurance industry and head of sustainability at EY.'] },
  { name: 'Jan-Olav Styrvold', slug: 'jan-olav-styrvold', mail: 'jan-olav@analytika.no',
    blurb: 'Former managing director of SAS Institute Norway; CFO and CIO.',
    bio: ['A long and varied career in IT: managing director of SAS Institute Norway, vice president of SAS Institute EMEA, and most recently CFO and CIO at the Norwegian Wine Monopoly.', 'More than a decade with Fornebu Consulting, a board director and board member of a number of companies, and a member of the Norwegian ICT Council.'] },
];

/* the people the current site names as contacts for an area or a role: name -> phone (published on the current site) */
export const PHONE = {
  'are-flataker-viken': '+47 950 44 440', 'eigminas-dagys': '+370 698 72239', 'lars-aga-reisaeter': '+47 915 39 541',
  'sindre-ones': '+47 940 61 661', 'eivind-borg': '+47 992 16 798', 'atle-melve': '+47 99 10 82 40', 'kjell-andreas-solberg': '+47 977 43 818',
};

/* open roles (the four on the current site) and the page for those who met us in Trondheim */
export const ROLES = [
  { id: 'pricing-actuary', name: 'Pricing actuary', area: 'pricing', fig: figPricing(), card: { bg: '#EEEEEE', fg: '#0B1428', acc: '#1B92D0' },
    ask: 'An ambitious pricing actuary who wants to help build something big.',
    lead: 'For a pricing actuary who wants to build the team, not only fill a seat in it.',
    body: ['The pricing team is built around actuaries who have set tariffs inside an insurer, and there is room for another one with the ambition to help it grow.', 'There is no long form to fill in. Write to Are Flataker Viken, the contact for the area, and say what you have done and what you want to do next.'],
    contacts: ['are-flataker-viken'] },
  { id: 'compliance-expert', name: 'Compliance expert', area: 'actuary', fig: figActuary(), card: { bg: '#1E3363', fg: '#F8FAFD', acc: '#F2B6C6' },
    ask: 'A business-minded compliance professional with strong regulatory expertise.',
    lead: 'For a compliance professional who wants to shape and grow a business area.',
    body: ['Analytika wants to scale its compliance work, and is looking for someone with strong regulatory expertise and a head for business. Experience from insurance, from consulting, or from both counts for a lot.', 'The offer is room: freedom to shape and grow the area inside Analytika, and a firm that is ready to invest together with the right person to make it happen.'],
    contacts: ['atle-melve', 'eivind-borg'] },
  { id: 'life-insurance-actuary', name: 'Life insurance actuary', area: 'actuary', fig: figActuary(), card: { bg: '#1E3363', fg: '#F8FAFD', acc: '#F2B6C6' },
    ask: 'An experienced life insurance actuary, ready to lead.',
    lead: 'For a life and pension actuary who is ready for a leadership role.',
    body: ['Analytika is widening its actuarial offering and needs a senior professional to lead the growth in life and pension.', 'The profile: five to ten years in life and pension insurance, from a consultancy or an insurer; analytical, self-driven, motivated by autonomy, and ready to take ownership of a business area.'],
    contacts: ['lars-aga-reisaeter', 'sindre-ones'] },
  { id: 'new-business-lead', name: 'New business lead', area: 'business-development', fig: galton('RLRLRL', 'R3'), card: { bg: '#E8EEF2', fg: '#0B1428', acc: '#D9547D' },
    ask: 'A commercially driven person with a business to lead.',
    lead: 'For someone who has turned ideas into growth, and has a business to lead.',
    body: ['Analytika is always looking for new ways to grow, in its consulting business and through new ventures. It wants commercially driven people with a record of turning ideas into growth, ideally close to what the firm does today: scaling a service, launching a product, opening a market.', 'The offer is freedom to shape and grow a business, with the backing of a firm that is ready to invest in the right ideas.'],
    contacts: ['atle-melve', 'lars-aga-reisaeter'] },
];

export const TRONDHEIM = {
  id: 'trondheim', name: 'Met us in Trondheim?',
  lead: 'For technologists who met us at Næringslivsdagene.',
  body: ['Analytika is looking for ambitious technologists who want to build, solve and create real value: developers, data scientists, analytical problem solvers and number crunchers. If you like data, modelling and numbers, and want to turn insight into better decisions, this is a place where you will feel at home.', 'People with an entrepreneurial streak are just as welcome: those with ideas, who take initiative and can combine innovation with consulting work in close contact with clients.', 'If you want to grow and shape your own path, in a team where technology and analysis make the difference, we would like to talk more after meeting you in Trondheim.'],
  contacts: ['eivind-borg', 'kjell-andreas-solberg'],
};

export const OFFER = [
  'You have a real say in your own development and career.',
  'You work with interesting clients and colleagues across the industry.',
  'The career moves fast, and partnership is a real possibility.',
  'Start-ups are open to you: your own ideas, as an investor or as a consultant.',
];
export const CULTURE = ['A Christmas party with the partners', 'Monthly get-togethers and social activities', 'Off-site gatherings'];

/* the statements of the site (from the earlier drafts) */
export const WORDS = {
  hero: 'Actuaries, pricing specialists, data engineers and consultants in Oslo.',
  smart: ['Smart', 'people', 'do their best work', 'when they are trusted.'],
  close: 'If you are good at what you do, we want to hear from you.',
  how: 'Plainly. We say what we mean, build before we describe, and back the ideas our people believe in.',
  clients: 'We work for the insurers of Norway, and some abroad. We do not list them. They know who they are.',
  who: 'Analytika is a place for smart people to get better at what they love, do good work for insurers, start new businesses, and enjoy it.',
};

export const slugArea = (id) => AREAS.find((a) => a.id === id);
export const person = (slug) => PEOPLE.find((p) => p.slug === slug) || PARTNERS.find((p) => p.slug === slug);
