export type SubjectRecommendation = 'CS' | 'ICT' | 'Both'

export interface Career {
  id: string
  title: string
  aliases: string[]
  category: string
  recommendation: SubjectRecommendation
  recommendationReason: string
  skillsApplied: string[]
  pathway: {
    igcse: string
    aLevel: string
    universityCourses: string[]
    otherSubjects: string[]
  }
  description: string
}

export const careers: Career[] = [
  // ── Technology ──────────────────────────────────────────────
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    aliases: ['software engineer', 'programmer', 'developer', 'coder', 'software developer', 'app developer'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'Computer Science 0478 teaches you programming in Python and algorithm design — the exact foundations of software engineering. You will write real programs, design efficient solutions, and understand how computers execute code from the ground up.',
    skillsApplied: [
      'Python programming',
      'Algorithm design & pseudocode',
      'Problem decomposition',
      'Database queries (SQL)',
      'Computational thinking',
      'Debugging & testing',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'Software Engineering', 'Information Systems'],
      otherSubjects: ['Mathematics', 'Physics', 'Further Mathematics'],
    },
    description:
      'Software engineers design, build and maintain applications, systems and tools used by millions of people worldwide.',
  },
  {
    id: 'ai-ml-engineer',
    title: 'AI / Machine Learning Engineer',
    aliases: ['ai engineer', 'machine learning', 'ml engineer', 'artificial intelligence', 'ai developer', 'deep learning'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 introduces algorithms, data structures, and emerging technologies including AI and expert systems — the building blocks of machine learning. Strong mathematical and computational thinking from CS is essential for this fast-growing field.',
    skillsApplied: [
      'Algorithm design',
      'Python programming',
      'Logical reasoning',
      'Emerging technologies (AI & machine learning)',
      'Computational thinking',
      'Data representation',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Artificial Intelligence', 'Computer Science', 'Data Science', 'Mathematics & Computer Science'],
      otherSubjects: ['Mathematics', 'Further Mathematics', 'Physics'],
    },
    description:
      'AI and machine learning engineers build intelligent systems that learn from data — powering recommendation engines, medical diagnostics, and autonomous vehicles.',
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    aliases: ['data scientist', 'data analyst', 'data analysis', 'analytics', 'statistician'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      "CS 0478 develops the algorithmic thinking, database skills (SQL), and Python programming ability that underpin data science. The course's focus on data representation and computational problem-solving maps directly to professional data work.",
    skillsApplied: [
      'Database queries (SQL)',
      'Python programming',
      'Algorithm design',
      'Data representation',
      'Computational thinking',
      'Problem decomposition',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Data Science', 'Computer Science', 'Mathematics & Statistics', 'Business Analytics'],
      otherSubjects: ['Mathematics', 'Statistics', 'Business Studies'],
    },
    description:
      'Data scientists analyse large datasets to uncover patterns and insights that guide business decisions, medical research, and government policy.',
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    aliases: ['cybersecurity', 'cyber security', 'ethical hacker', 'security analyst', 'penetration tester', 'pen tester', 'hacker'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers cybersecurity threats (DDoS, hacking, malware, phishing), encryption (symmetric and asymmetric), and network protocols — content that professional cybersecurity analysts use daily. This is one of the most in-demand careers globally.',
    skillsApplied: [
      'Cybersecurity threats & defences',
      'Symmetric & asymmetric encryption',
      'Network hardware & protocols',
      'Boolean logic',
      'Algorithm design',
      'Computational thinking',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Cybersecurity', 'Computer Science', 'Information Security', 'Digital Forensics'],
      otherSubjects: ['Mathematics', 'Physics'],
    },
    description:
      'Cybersecurity analysts protect organisations from digital attacks, data breaches, and malware by monitoring systems and designing defences.',
  },
  {
    id: 'game-developer',
    title: 'Game Developer',
    aliases: ['game developer', 'game designer', 'game programmer', 'video game', 'game dev', 'indie developer'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'Game development is fundamentally programming and algorithm design. CS 0478 teaches Python programming, data structures (arrays), and computational thinking — the core skills behind game mechanics, physics engines, and AI behaviours in games.',
    skillsApplied: [
      'Python programming',
      'Algorithm design',
      'Arrays (1D and 2D)',
      'Boolean logic',
      'Problem decomposition',
      'Computational thinking',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Game Development', 'Computer Science', 'Software Engineering', 'Digital Media'],
      otherSubjects: ['Mathematics', 'Art & Design', 'Physics'],
    },
    description:
      'Game developers create the code, logic, and systems behind video games — from indie mobile games to AAA console titles.',
  },
  {
    id: 'web-designer',
    title: 'Web Designer',
    aliases: ['web designer', 'web developer', 'front end developer', 'frontend developer', 'website designer', 'html developer'],
    category: 'Technology',
    recommendation: 'ICT',
    recommendationReason:
      "ICT 0417 teaches HTML, CSS, and web authoring directly — you will build actual web pages using the same languages professional web designers use every day. The course also covers image handling, layout, and document production for professional-quality output.",
    skillsApplied: [
      'HTML (tables, images, hyperlinks, div tags)',
      'CSS (external stylesheets, fonts, backgrounds)',
      'Web authoring & page layout',
      'Working with images',
      'Document production',
      'Audience & copyright awareness',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Web Design & Development', 'Digital Media', 'Information Technology', 'Computing'],
      otherSubjects: ['Art & Design', 'Mathematics', 'Business Studies'],
    },
    description:
      'Web designers create the look, feel, and structure of websites — combining visual design with technical implementation using HTML and CSS.',
  },
  {
    id: 'network-engineer',
    title: 'Network Engineer',
    aliases: ['network engineer', 'network administrator', 'systems administrator', 'infrastructure engineer', 'networking'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches network hardware (NIC, MAC address, IP address, routers), protocols (HTTP/HTTPS, DNS), and data transmission (packet switching, error detection) — the technical foundations of professional network engineering.',
    skillsApplied: [
      'Network hardware (NIC, MAC address, IP, router)',
      'Data transmission protocols',
      'Packet switching & error detection',
      'Encryption & cybersecurity',
      'Hardware & embedded systems',
      'Algorithm design',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Network Engineering', 'Computer Science', 'Information Technology', 'Telecommunications'],
      otherSubjects: ['Mathematics', 'Physics'],
    },
    description:
      'Network engineers design, build and maintain the infrastructure that connects computers — from local office networks to global internet systems.',
  },
  {
    id: 'ux-designer',
    title: 'UX Designer',
    aliases: ['ux designer', 'ui designer', 'user experience', 'user interface', 'product designer', 'interaction designer'],
    category: 'Technology',
    recommendation: 'ICT',
    recommendationReason:
      "ICT 0417 develops practical digital skills — document production, presentation design, and database-driven interfaces — that give UX designers an understanding of how systems work alongside user needs. The course's emphasis on audience awareness directly applies to UX.",
    skillsApplied: [
      'Document production & layout',
      'Presentation design',
      'Database forms & reports',
      'eSafety & audience awareness',
      'Working with images',
      'Data presentation & visualisation',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['UX Design', 'Human-Computer Interaction', 'Digital Media', 'Information Technology'],
      otherSubjects: ['Art & Design', 'Business Studies', 'Psychology'],
    },
    description:
      'UX designers research how people use digital products and design interfaces that are intuitive, accessible, and enjoyable to use.',
  },
  {
    id: 'it-support',
    title: 'IT Support Technician',
    aliases: ['it support', 'tech support', 'helpdesk', 'it technician', 'computer technician', 'systems support'],
    category: 'Technology',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 provides broad knowledge of computer systems, input/output devices, storage, networks, and software — exactly the practical knowledge IT support professionals draw on daily. The course also covers eSafety and data security relevant to support roles.',
    skillsApplied: [
      'Computer systems & components',
      'Input/output/storage devices',
      'Networks & connectivity',
      'eSafety & data security',
      'File management',
      'Software applications (Word, Excel, Access)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Information Technology', 'Computer Science', 'Network Administration', 'Business Information Systems'],
      otherSubjects: ['Business Studies', 'Mathematics'],
    },
    description:
      'IT support technicians help individuals and organisations troubleshoot and maintain computer systems, software, and networks.',
  },
  {
    id: 'digital-marketer',
    title: 'Digital Marketer',
    aliases: ['digital marketer', 'marketing', 'social media manager', 'seo specialist', 'content marketer', 'digital marketing'],
    category: 'Technology',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 develops spreadsheet skills for data analysis, presentation skills for campaign reporting, and an understanding of how digital systems and the internet work — all directly applicable to digital marketing roles where data drives decisions.',
    skillsApplied: [
      'Spreadsheets & data analysis',
      'Charts & data visualisation',
      'Presentation design',
      'Effects of IT on society & communication',
      'eSafety & audience awareness',
      'Document production',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Digital Marketing', 'Business Information Systems', 'Media Studies', 'Computing'],
      otherSubjects: ['Business Studies', 'English Language', 'Mathematics'],
    },
    description:
      'Digital marketers promote brands and products online using social media, email, search engines, and data analytics to reach target audiences.',
  },

  // ── Healthcare ───────────────────────────────────────────────
  {
    id: 'doctor',
    title: 'Doctor / Physician',
    aliases: ['doctor', 'physician', 'gp', 'general practitioner', 'surgeon', 'medicine', 'medical doctor'],
    category: 'Healthcare',
    recommendation: 'Both',
    recommendationReason:
      'Both subjects strengthen a medical career. CS 0478 prepares you for AI-driven diagnostics, medical data analysis, and understanding how expert systems work in healthcare. ICT 0417 gives you the digital literacy — records systems, databases, and data handling — used in every clinical setting.',
    skillsApplied: [
      'Emerging technologies & AI (CS)',
      'Expert systems in healthcare (CS)',
      'Database design & management (ICT)',
      'Data security & eSafety (ICT)',
      'Logical reasoning (CS)',
      'ICT applications in medicine (ICT)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Medicine', 'Biomedical Science', 'Health Informatics', 'Medical Data Science'],
      otherSubjects: ['Biology', 'Chemistry', 'Mathematics'],
    },
    description:
      'Doctors diagnose and treat illness across hospitals, clinics, and specialist services. Modern medicine increasingly relies on digital tools, AI diagnostics, and data.',
  },
  {
    id: 'medical-data-analyst',
    title: 'Medical Data Analyst',
    aliases: ['medical data analyst', 'health data analyst', 'clinical data analyst', 'biostatistician', 'health informatics'],
    category: 'Healthcare',
    recommendation: 'CS',
    recommendationReason:
      "CS 0478's database, algorithm, and Python programming skills are central to medical data analysis. The course teaches SQL queries, data representation, and computational thinking that analysts use to extract meaning from patient datasets and improve outcomes.",
    skillsApplied: [
      'Database queries (SQL)',
      'Data representation',
      'Algorithm design',
      'Python programming',
      'Computational thinking',
      'Problem decomposition',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Data Science', 'Health Informatics', 'Computer Science', 'Statistics'],
      otherSubjects: ['Mathematics', 'Biology', 'Statistics'],
    },
    description:
      'Medical data analysts process and interpret clinical datasets to improve patient outcomes, guide research, and support hospital management decisions.',
  },
  {
    id: 'healthcare-it-manager',
    title: 'Healthcare IT Manager',
    aliases: ['healthcare it', 'health it', 'hospital it manager', 'clinical systems manager', 'nhs it'],
    category: 'Healthcare',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 covers the full range of digital systems in healthcare contexts: databases, networks, booking systems, and expert systems — all of which feature in the ICT 0417 curriculum under real-world ICT applications. This is the most directly relevant qualification for healthcare IT management.',
    skillsApplied: [
      'ICT applications in medicine & healthcare',
      'Database design & queries',
      'Networks & systems',
      'Data security & eSafety',
      'Systems life cycle',
      'File management',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Health Informatics', 'Information Technology', 'Business Information Systems', 'Healthcare Management'],
      otherSubjects: ['Biology', 'Business Studies', 'Mathematics'],
    },
    description:
      'Healthcare IT managers oversee digital systems in hospitals and clinics — from patient record systems to medical imaging software and network infrastructure.',
  },
  {
    id: 'pharmacist',
    title: 'Pharmacist',
    aliases: ['pharmacist', 'pharmacy', 'dispensing', 'pharmaceutical'],
    category: 'Healthcare',
    recommendation: 'Both',
    recommendationReason:
      'ICT 0417 covers database management and digital systems directly applicable to pharmacy stock and patient record systems. CS 0478 supports understanding of automated dispensing systems and the algorithmic logic behind drug interaction software.',
    skillsApplied: [
      'Database design & queries (ICT)',
      'Expert systems & automation (CS)',
      'Data security (ICT)',
      'ICT applications in medicine (ICT)',
      'Logical reasoning (CS)',
      'Spreadsheets for stock management (ICT)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Pharmacy', 'Pharmaceutical Sciences', 'Health Informatics', 'Biomedical Science'],
      otherSubjects: ['Chemistry', 'Biology', 'Mathematics'],
    },
    description:
      'Pharmacists dispense medicines, counsel patients, and manage pharmaceutical databases and inventory systems in hospitals and retail settings.',
  },
  {
    id: 'nurse',
    title: 'Nurse',
    aliases: ['nurse', 'nursing', 'registered nurse', 'healthcare assistant', 'midwife'],
    category: 'Healthcare',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 covers real-world healthcare IT applications including electronic patient records, booking systems, and data security — skills directly relevant to nursing practice in modern digital hospitals where digital record-keeping is standard.',
    skillsApplied: [
      'ICT applications in healthcare',
      'Database systems & records',
      'Data security & eSafety',
      'Document production',
      'Effects of IT on society',
      'File management',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Nursing', 'Health Informatics', 'Healthcare Studies', 'Biomedical Science'],
      otherSubjects: ['Biology', 'Chemistry', 'Sociology'],
    },
    description:
      'Nurses provide direct patient care and increasingly use digital systems for records, medication administration, and patient monitoring.',
  },

  // ── Business & Finance ───────────────────────────────────────
  {
    id: 'accountant',
    title: 'Accountant',
    aliases: ['accountant', 'accounting', 'bookkeeper', 'chartered accountant', 'auditor', 'tax advisor', 'finance'],
    category: 'Business & Finance',
    recommendation: 'ICT',
    recommendationReason:
      "ICT 0417's spreadsheet skills — formulae, VLOOKUP, XLOOKUP, conditional formatting, charts, and data analysis — are the exact tools accountants use daily in Excel and Google Sheets. The database skills also apply directly to financial record systems.",
    skillsApplied: [
      'Spreadsheets (formulae, IF, VLOOKUP, XLOOKUP, HLOOKUP)',
      'Charts & data visualisation',
      'Conditional formatting, sorting & filtering',
      'Database design & queries',
      'Document production',
      'Data analysis',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Accounting', 'Finance', 'Business Information Systems', 'Economics'],
      otherSubjects: ['Mathematics', 'Business Studies', 'Economics'],
    },
    description:
      'Accountants manage financial records, prepare tax returns, and advise individuals and businesses on financial decisions.',
  },
  {
    id: 'financial-analyst',
    title: 'Financial Analyst',
    aliases: ['financial analyst', 'investment analyst', 'quantitative analyst', 'quant', 'portfolio manager', 'equity analyst'],
    category: 'Business & Finance',
    recommendation: 'Both',
    recommendationReason:
      'ICT 0417 provides advanced spreadsheet and data analysis skills used daily in financial modelling. CS 0478 supports the algorithmic thinking and data science techniques increasingly used in quantitative finance, automated trading, and risk analysis systems.',
    skillsApplied: [
      'Spreadsheets & functions (ICT)',
      'Data analysis & charts (ICT)',
      'Algorithm design (CS)',
      'Database queries (both)',
      'Computational thinking (CS)',
      'Conditional formatting & sorting (ICT)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Finance', 'Economics', 'Mathematics & Statistics', 'Business Analytics', 'Computer Science'],
      otherSubjects: ['Mathematics', 'Economics', 'Business Studies'],
    },
    description:
      'Financial analysts evaluate investment opportunities, market trends, and economic data to guide financial decisions for banks, companies, and investors.',
  },
  {
    id: 'fintech-developer',
    title: 'FinTech Developer',
    aliases: ['fintech', 'fin tech', 'financial technology', 'banking developer', 'payments developer', 'blockchain developer', 'crypto developer'],
    category: 'Business & Finance',
    recommendation: 'CS',
    recommendationReason:
      "CS 0478 covers blockchain and digital currency, cybersecurity, encryption, and programming — the exact technical foundations of financial technology. The course's blockchain topic is unique among IGCSE subjects and directly relevant to modern FinTech careers.",
    skillsApplied: [
      'Blockchain & digital currency',
      'Symmetric & asymmetric encryption',
      'Python programming',
      'Cybersecurity threats & solutions',
      'Algorithm design',
      'Network protocols (HTTP/HTTPS)',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'FinTech', 'Mathematics & Computer Science', 'Software Engineering'],
      otherSubjects: ['Mathematics', 'Business Studies', 'Economics'],
    },
    description:
      'FinTech developers build the digital financial tools used by banks, payment services, and investment platforms — from mobile banking apps to cryptocurrency systems.',
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    aliases: ['business analyst', 'systems analyst', 'management consultant', 'operations analyst', 'process analyst'],
    category: 'Business & Finance',
    recommendation: 'ICT',
    recommendationReason:
      "ICT 0417 teaches the systems life cycle, database design, and how ICT shapes organisations — directly mapping to what business analysts do. The course's breadth across ICT applications, modelling, and digital communication mirrors the BA role.",
    skillsApplied: [
      'Systems life cycle',
      'Database design & queries',
      'ICT applications & modelling',
      'Spreadsheet analysis',
      'Document production',
      'Effects of IT on organisations',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Business Information Systems', 'Management Information Systems', 'Computer Science', 'Business Studies'],
      otherSubjects: ['Business Studies', 'Mathematics', 'Economics'],
    },
    description:
      'Business analysts identify organisational problems and design IT systems or process improvements that solve them — bridging business needs and technical solutions.',
  },
  {
    id: 'entrepreneur',
    title: 'Entrepreneur',
    aliases: ['entrepreneur', 'startup founder', 'startup', 'business owner', 'founder', 'self employed'],
    category: 'Business & Finance',
    recommendation: 'Both',
    recommendationReason:
      'Both subjects build skills entrepreneurs use. ICT 0417 gives you practical digital tools — spreadsheets, databases, web design, presentations — to run a business. CS 0478 enables you to build your own software products, automate processes, and understand the technical side of a tech startup.',
    skillsApplied: [
      'Web authoring HTML & CSS (ICT)',
      'Spreadsheets & financial modelling (ICT)',
      'Python programming (CS)',
      'Database systems (both)',
      'ICT applications in business (ICT)',
      'Problem decomposition (CS)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'Business Information Systems', 'Entrepreneurship', 'Digital Business'],
      otherSubjects: ['Business Studies', 'Economics', 'Mathematics'],
    },
    description:
      'Entrepreneurs start and grow their own businesses — often using digital tools, online platforms, and data to reach customers and scale operations.',
  },

  // ── Law & Government ─────────────────────────────────────────
  {
    id: 'lawyer',
    title: 'Lawyer',
    aliases: ['lawyer', 'solicitor', 'barrister', 'attorney', 'legal', 'law', 'advocate'],
    category: 'Law & Government',
    recommendation: 'ICT',
    recommendationReason:
      "ICT 0417 builds strong document production, database research, and digital communication skills — all essential in legal practice. The course's coverage of data security, copyright, and eSafety also has direct legal relevance in an increasingly digital legal landscape.",
    skillsApplied: [
      'Document production & formatting',
      'Database research & queries',
      'eSafety & copyright law',
      'Data security',
      'Presentation design',
      'File management',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Law', 'Legal Technology', 'Business Information Systems', 'Criminal Justice'],
      otherSubjects: ['English Language', 'Business Studies', 'History'],
    },
    description:
      'Lawyers advise clients, draft legal documents, and represent individuals and organisations in legal proceedings. Digital research and document management are central to modern legal practice.',
  },
  {
    id: 'cybercrime-investigator',
    title: 'Cybercrime Investigator',
    aliases: ['cybercrime investigator', 'digital forensics', 'digital forensic analyst', 'cyber investigator', 'police cyber', 'forensics'],
    category: 'Law & Government',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers cybersecurity threats (hacking, malware, DDoS, phishing), encryption, and network protocols in depth — the exact technical knowledge cybercrime investigators apply when tracking attackers and analysing digital evidence.',
    skillsApplied: [
      'Cybersecurity threats & defences',
      'Encryption (symmetric & asymmetric)',
      'Network hardware & protocols',
      'Data representation',
      'Boolean logic',
      'Algorithm design',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Cybersecurity', 'Computer Science', 'Digital Forensics', 'Criminal Justice & Technology'],
      otherSubjects: ['Mathematics', 'Law', 'Physics'],
    },
    description:
      'Cybercrime investigators analyse digital evidence, track hackers, and support prosecutions of online fraud, data theft, and network intrusions.',
  },
  {
    id: 'policy-analyst',
    title: 'Policy Analyst',
    aliases: ['policy analyst', 'policy advisor', 'government analyst', 'research analyst', 'public policy', 'civil servant'],
    category: 'Law & Government',
    recommendation: 'ICT',
    recommendationReason:
      "ICT 0417's data analysis, spreadsheet, and database skills are central to policy analysis work. The course's coverage of the effects of IT on society also gives policy analysts a direct understanding of the digital issues they will research and regulate.",
    skillsApplied: [
      'Spreadsheets & data analysis',
      'Database queries & reporting',
      'Effects of IT on society',
      'Document production',
      'Charts & data visualisation',
      'Data security & policy',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Public Policy', 'Political Science', 'Data Science', 'Economics', 'International Relations'],
      otherSubjects: ['Economics', 'Sociology', 'History', 'Mathematics'],
    },
    description:
      'Policy analysts research and evaluate government policies, using data and evidence to recommend improvements in areas from healthcare to education and technology regulation.',
  },

  // ── Creative & Media ─────────────────────────────────────────
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    aliases: ['graphic designer', 'graphic design', 'visual designer', 'brand designer', 'illustrator', 'artist'],
    category: 'Creative & Media',
    recommendation: 'ICT',
    recommendationReason:
      "ICT 0417 covers working with images, page layout, document production, and presentation design — practical digital skills that transfer directly to graphic design work. The course also covers web design with HTML and CSS, expanding a graphic designer's digital skill set.",
    skillsApplied: [
      'Working with images & graphics',
      'Page layout & document design',
      'Document production & formatting',
      'Web authoring (HTML & CSS)',
      'Presentation design',
      'Audience & copyright awareness',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Graphic Design', 'Digital Media', 'Visual Communication', 'Web Design'],
      otherSubjects: ['Art & Design', 'Business Studies'],
    },
    description:
      'Graphic designers create visual content for print and digital media — logos, advertisements, website graphics, and brand identities.',
  },
  {
    id: 'journalist',
    title: 'Journalist / Content Creator',
    aliases: ['journalist', 'content creator', 'writer', 'reporter', 'blogger', 'youtuber', 'podcaster', 'media'],
    category: 'Creative & Media',
    recommendation: 'ICT',
    recommendationReason:
      "ICT 0417 builds document production, presentation, and digital communication skills essential for modern journalism. Understanding how digital media, the internet, and content platforms work — all covered in ICT — gives journalists a critical edge in the digital media landscape.",
    skillsApplied: [
      'Document production & formatting',
      'Presentation design',
      'Effects of IT on society & communication',
      'Web authoring (HTML & CSS)',
      'Working with images & media',
      'eSafety & copyright',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Journalism', 'Media Studies', 'Digital Media', 'Communications & Technology'],
      otherSubjects: ['English Language', 'Sociology', 'Business Studies'],
    },
    description:
      'Journalists and content creators research, write, and publish stories, videos, and digital content across news outlets, social media, and online platforms.',
  },
  {
    id: 'architect',
    title: 'Architect',
    aliases: ['architect', 'architecture', 'urban designer', 'building designer', 'cad designer'],
    category: 'Creative & Media',
    recommendation: 'Both',
    recommendationReason:
      "Modern architects use CAD (Computer-Aided Design) software and algorithmic design tools. CS 0478 develops the computational thinking and algorithm skills behind generative design software. ICT 0417 provides the practical digital tools — document production, presentation, and data management — used throughout architectural practice.",
    skillsApplied: [
      'Computational thinking & algorithms (CS)',
      'Problem decomposition (CS)',
      'Document production & layout (ICT)',
      'Presentation design (ICT)',
      'Working with images (ICT)',
      'Data representation (CS)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Architecture', 'Urban Design', 'Computational Design', 'Civil Engineering'],
      otherSubjects: ['Mathematics', 'Physics', 'Art & Design'],
    },
    description:
      'Architects design buildings and spaces — combining structural knowledge, aesthetics, and digital modelling tools to create functional and beautiful environments.',
  },

  // ── Engineering ──────────────────────────────────────────────
  {
    id: 'mechanical-engineer',
    title: 'Mechanical Engineer',
    aliases: ['mechanical engineer', 'mechanical engineering', 'robotics engineer', 'aerospace engineer', 'mechatronics'],
    category: 'Engineering',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers robotics, automated systems, algorithm design, and Boolean logic — the computational foundations of modern mechanical engineering. Robotics and embedded systems, taught in CS, are now central to mechanical and aerospace engineering practice.',
    skillsApplied: [
      'Robotics & automated systems',
      'Boolean logic & logic gates',
      'Algorithm design',
      'Hardware & embedded systems',
      'Logical reasoning',
      'Computational thinking',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Mechanical Engineering', 'Robotics', 'Aerospace Engineering', 'Mechatronics'],
      otherSubjects: ['Mathematics', 'Physics', 'Further Mathematics'],
    },
    description:
      'Mechanical engineers design and build physical systems and machines — from engines and robotics to medical devices and aerospace components.',
  },
  {
    id: 'electrical-engineer',
    title: 'Electrical / Electronics Engineer',
    aliases: ['electrical engineer', 'electronics engineer', 'circuit designer', 'embedded systems', 'hardware engineer', 'semiconductor'],
    category: 'Engineering',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches Boolean algebra, logic gates (AND, OR, NOT, NAND, NOR, XOR), truth tables, and CPU/hardware architecture — the mathematical language of digital electronics and circuit design. This is the most directly relevant IGCSE subject for electrical engineering.',
    skillsApplied: [
      'Boolean logic & gates (AND, OR, NOT, NAND, NOR, XOR)',
      'Logic expressions & truth tables',
      'CPU architecture & hardware',
      'Data representation in binary & hexadecimal',
      'Embedded systems',
      'Algorithm design',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Electrical Engineering', 'Electronics', 'Computer Engineering', 'Telecommunications'],
      otherSubjects: ['Mathematics', 'Physics', 'Further Mathematics'],
    },
    description:
      'Electrical engineers design and build electrical systems — from power grids and circuits to semiconductors, microcontrollers, and consumer electronics.',
  },

  // ── Technology (continued) ────────────────────────────────
  {
    id: 'cloud-devops-engineer',
    title: 'Cloud / DevOps Engineer',
    aliases: ['cloud engineer', 'devops', 'devops engineer', 'cloud computing', 'site reliability engineer', 'sre', 'infrastructure engineer', 'aws', 'azure', 'gcp'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches networks, TCP/IP, client-server architecture, operating systems, and security — the exact foundations of cloud infrastructure. You will understand how servers communicate, how data moves across the internet, and how systems are secured, which are core DevOps skills.',
    skillsApplied: [
      'Networks & TCP/IP protocols',
      'Client-server architecture',
      'Operating systems & hardware',
      'Cybersecurity principles',
      'Algorithm & systems thinking',
      'Boolean logic & binary data',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'Software Engineering', 'Information Technology', 'Systems Engineering'],
      otherSubjects: ['Mathematics', 'Physics'],
    },
    description:
      'Cloud and DevOps engineers build and manage the infrastructure that runs software at scale — using platforms like AWS, Azure, and Google Cloud to automate, monitor, and deploy systems reliably.',
  },
  {
    id: 'mobile-app-developer',
    title: 'Mobile App Developer',
    aliases: ['mobile developer', 'app developer', 'ios developer', 'android developer', 'flutter developer', 'react native', 'mobile engineer'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches programming in Python, algorithm design, data structures, and problem decomposition — skills that transfer directly to building mobile apps. Understanding how programs handle input, process data, and display output is the foundation of every mobile application.',
    skillsApplied: [
      'Python programming & logic',
      'Algorithm design & data structures',
      'Problem decomposition',
      'User interface design concepts',
      'Debugging & testing',
      'Working with data (arrays, files)',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'Software Engineering', 'Mobile Computing'],
      otherSubjects: ['Mathematics', 'Design & Technology'],
    },
    description:
      'Mobile app developers build the apps on your phone — from social media and games to banking and health apps — for iOS and Android platforms.',
  },
  {
    id: 'database-administrator',
    title: 'Database Administrator',
    aliases: ['dba', 'database administrator', 'database engineer', 'sql developer', 'data engineer', 'data architect'],
    category: 'Technology',
    recommendation: 'Both',
    recommendationReason:
      "CS 0478 teaches SQL queries, relational databases, and data structures — core DBA skills. ICT 0417 covers spreadsheets and data handling in practical business contexts. Together they give you both the technical depth (CS) and real-world data management experience (ICT) that database roles demand.",
    skillsApplied: [
      'SQL & relational databases (CS)',
      'Data structures & storage (CS)',
      'Spreadsheet & data tools (ICT)',
      'Data validation & integrity',
      'Algorithm design (CS)',
      'Information management (ICT)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'Information Systems', 'Data Engineering', 'Software Engineering'],
      otherSubjects: ['Mathematics', 'Business Studies'],
    },
    description:
      'Database administrators design, maintain, and secure the databases that store an organisation\'s most critical data — from customer records to financial transactions.',
  },
  {
    id: 'it-project-manager',
    title: 'IT Project Manager',
    aliases: ['it project manager', 'project manager', 'scrum master', 'agile coach', 'product owner', 'delivery manager', 'programme manager'],
    category: 'Technology',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches project planning, document production, spreadsheet-based tracking, communication systems, and presenting information to stakeholders — exactly the toolkit of an IT project manager. You learn how technology fits into organisations and how to manage information flows across teams.',
    skillsApplied: [
      'Project planning & scheduling (ICT)',
      'Spreadsheet modelling (ICT)',
      'Document production (ICT)',
      'Communication & presentation (ICT)',
      'Data analysis & reporting (ICT)',
      'Understanding of technology systems',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Business Studies',
      universityCourses: ['Information Technology Management', 'Business Information Systems', 'Computer Science', 'Management'],
      otherSubjects: ['Business Studies', 'Mathematics', 'Economics'],
    },
    description:
      'IT project managers plan, coordinate, and deliver technology projects — keeping teams on track, budgets in check, and stakeholders informed from kickoff to launch.',
  },
  {
    id: 'blockchain-developer',
    title: 'Blockchain Developer',
    aliases: ['blockchain developer', 'blockchain', 'smart contracts', 'web3 developer', 'cryptocurrency developer', 'solidity developer', 'defi developer'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers encryption, hashing, data representation, networks, security, and algorithm design — the exact technical foundations of blockchain. Cryptographic hashing and peer-to-peer networking concepts taught in CS directly underpin how blockchains work.',
    skillsApplied: [
      'Encryption & cryptographic concepts',
      'Data representation & hashing',
      'Network architecture & protocols',
      'Algorithm design',
      'Python programming',
      'Cybersecurity principles',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'Software Engineering', 'Mathematics', 'Information Security'],
      otherSubjects: ['Mathematics', 'Economics', 'Physics'],
    },
    description:
      'Blockchain developers build decentralised applications and smart contracts on platforms like Ethereum — powering cryptocurrency, DeFi, supply chain tracking, and digital ownership systems.',
  },

  // ── Healthcare (continued) ────────────────────────────────
  {
    id: 'biomedical-engineer',
    title: 'Biomedical Engineer',
    aliases: ['biomedical engineer', 'biomedical engineering', 'medical device engineer', 'clinical engineer', 'bioinformatics', 'medical technology'],
    category: 'Healthcare',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers algorithms, embedded systems, Boolean logic, and hardware — the computational core of medical device design. Modern biomedical devices (heart monitors, prosthetics, imaging systems) run on the same programming and systems logic taught in CS.',
    skillsApplied: [
      'Algorithm design & logic',
      'Hardware & embedded systems',
      'Boolean logic & truth tables',
      'Data representation (binary/binary signals)',
      'Programming fundamentals',
      'Computational thinking',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Biomedical Engineering', 'Medical Technology', 'Electronic Engineering', 'Biotechnology'],
      otherSubjects: ['Mathematics', 'Biology', 'Physics', 'Chemistry'],
    },
    description:
      'Biomedical engineers design medical devices, diagnostic equipment, and healthcare technology — bridging the gap between engineering and medicine to improve patient care.',
  },
  {
    id: 'health-informatics-specialist',
    title: 'Health Informatics Specialist',
    aliases: ['health informatics', 'clinical informatics', 'health data manager', 'ehealth', 'electronic health records', 'health systems analyst'],
    category: 'Healthcare',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches information systems, data management, databases, and digital communication — core skills for managing electronic health records and hospital information systems. The practical focus on real-world data handling and system design maps directly to health informatics.',
    skillsApplied: [
      'Database & information management (ICT)',
      'Spreadsheet data analysis (ICT)',
      'Document production (ICT)',
      'Communication systems (ICT)',
      'Data presentation & reporting (ICT)',
      'Understanding of IT in organisations',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Information Technology',
      universityCourses: ['Health Informatics', 'Medical Information Management', 'Computer Science', 'Public Health'],
      otherSubjects: ['Biology', 'Business Studies', 'Mathematics'],
    },
    description:
      'Health informatics specialists manage the digital systems that store, share, and analyse patient data — ensuring hospitals and clinics run efficiently with accurate, secure health records.',
  },

  // ── Business & Finance (continued) ───────────────────────
  {
    id: 'supply-chain-manager',
    title: 'Supply Chain / Logistics Manager',
    aliases: ['supply chain', 'logistics manager', 'operations manager', 'procurement', 'supply chain management', 'inventory manager', 'warehouse manager'],
    category: 'Business & Finance',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches spreadsheet modelling, database management, data analysis, and business information systems — the tools supply chain managers use daily to track inventory, model costs, and manage supplier data. Strong ICT skills are the practical backbone of modern logistics operations.',
    skillsApplied: [
      'Spreadsheet modelling & data analysis (ICT)',
      'Database management (ICT)',
      'Document production & reporting (ICT)',
      'Information systems in organisations (ICT)',
      'Data presentation (ICT)',
      'Communication tools (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Business Studies',
      universityCourses: ['Supply Chain Management', 'Logistics', 'Business Administration', 'Operations Management'],
      otherSubjects: ['Mathematics', 'Business Studies', 'Economics'],
    },
    description:
      'Supply chain managers coordinate the flow of goods, data, and money from suppliers to customers — optimising logistics networks to cut costs and improve delivery speed.',
  },
  {
    id: 'ecommerce-manager',
    title: 'E-Commerce Manager',
    aliases: ['ecommerce', 'e-commerce manager', 'online retail', 'shopify', 'amazon seller', 'digital commerce', 'online store manager'],
    category: 'Business & Finance',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 covers digital communication, web content, data management, and online systems — exactly what running an e-commerce operation demands. From managing product databases to digital marketing and customer communication, ICT gives you the practical digital skills for online retail.',
    skillsApplied: [
      'Web content & digital publishing (ICT)',
      'Spreadsheet & data management (ICT)',
      'Communication systems & email (ICT)',
      'Database management (ICT)',
      'Data presentation & reporting (ICT)',
      'Understanding of digital systems (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Business Studies',
      universityCourses: ['Business Administration', 'Digital Marketing', 'Information Systems', 'Entrepreneurship'],
      otherSubjects: ['Business Studies', 'Economics', 'Mathematics'],
    },
    description:
      'E-commerce managers run online stores — managing product listings, digital marketing campaigns, inventory systems, and customer experience to drive online sales.',
  },

  // ── Law & Government (continued) ─────────────────────────
  {
    id: 'data-protection-officer',
    title: 'Data Protection Officer',
    aliases: ['data protection officer', 'dpo', 'privacy officer', 'gdpr', 'data privacy', 'information security officer', 'compliance officer'],
    category: 'Law & Government',
    recommendation: 'Both',
    recommendationReason:
      "CS 0478 covers cybersecurity, encryption, data legislation, and privacy — exactly what a DPO needs technically. ICT 0417 covers the legal and ethical use of ICT, data protection laws, and information management in organisations. Both subjects directly address privacy law and data security from different angles.",
    skillsApplied: [
      'Cybersecurity & encryption (CS)',
      'Data legislation & privacy law (both)',
      'Ethical use of ICT (ICT)',
      'Information security (CS)',
      'Database & data management (ICT)',
      'Risk assessment thinking',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Law or Computer Science',
      universityCourses: ['Law', 'Computer Science', 'Information Security', 'Cybersecurity Management'],
      otherSubjects: ['Law', 'Business Studies', 'Mathematics'],
    },
    description:
      'Data Protection Officers ensure organisations handle personal data legally and ethically — advising on GDPR compliance, conducting audits, and managing data breach responses.',
  },

  // ── Creative & Media (continued) ─────────────────────────
  {
    id: 'animator-3d-artist',
    title: 'Animator / 3D Artist',
    aliases: ['animator', '3d artist', 'animation', 'cgi artist', 'vfx artist', 'motion graphics', '3d modelling', 'visual effects', 'vfx', 'character artist'],
    category: 'Creative & Media',
    recommendation: 'Both',
    recommendationReason:
      "CS 0478 teaches algorithms, data representation, and computational thinking — the mathematical foundations of 3D rendering, physics simulations, and procedural animation. ICT 0417 covers digital imaging tools, image editing, and working with creative software — the practical production side of 3D art and animation.",
    skillsApplied: [
      'Working with images & graphics (ICT)',
      'Algorithm design (CS — drives procedural animation)',
      'Data representation & binary (CS — colour/pixel data)',
      'Presentation & visual design (ICT)',
      'Computational thinking (CS)',
      'Digital tools & software (ICT)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Art & Design or Computer Science',
      universityCourses: ['Animation', 'Computer Graphics', 'Visual Effects', 'Game Art', 'Digital Media'],
      otherSubjects: ['Art & Design', 'Mathematics', 'Physics'],
    },
    description:
      'Animators and 3D artists create the characters, worlds, and visual effects you see in films, games, and advertising — combining artistic skill with specialist 3D software.',
  },
  {
    id: 'social-media-manager',
    title: 'Social Media Manager',
    aliases: ['social media manager', 'social media', 'content manager', 'community manager', 'social media marketing', 'influencer marketing', 'brand manager'],
    category: 'Creative & Media',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 covers digital communication, web publishing, multimedia content, data analysis, and presenting information to audiences — directly applicable to managing social media accounts and content strategies. The practical skills in document production, image handling, and online tools are the daily toolkit of a social media manager.',
    skillsApplied: [
      'Digital communication & publishing (ICT)',
      'Presentation & visual design (ICT)',
      'Spreadsheet data analysis (ICT)',
      'Working with images & media (ICT)',
      'Web content management (ICT)',
      'Data-driven decision making (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Business Studies or Media Studies',
      universityCourses: ['Marketing', 'Communications', 'Digital Media', 'Business Administration'],
      otherSubjects: ['Business Studies', 'English', 'Art & Design'],
    },
    description:
      'Social media managers create, schedule, and analyse content across platforms like Instagram, TikTok, and LinkedIn — building brand audiences and driving engagement.',
  },

  // ── Engineering (continued) ───────────────────────────────
  {
    id: 'civil-engineer',
    title: 'Civil Engineer',
    aliases: ['civil engineer', 'civil engineering', 'structural engineer', 'construction engineer', 'geotechnical engineer', 'infrastructure engineer'],
    category: 'Engineering',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 develops computational thinking, algorithm design, data modelling, and simulation skills — increasingly essential in civil engineering for structural analysis software, BIM (Building Information Modelling), and infrastructure simulations. Boolean logic and systems thinking underpin the modelling tools used in modern civil engineering.',
    skillsApplied: [
      'Computational thinking & algorithms',
      'Data modelling & representation',
      'Systems design & analysis',
      'Boolean logic & problem solving',
      'Simulation concepts',
      'Algorithm design',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Mathematics or Physics',
      universityCourses: ['Civil Engineering', 'Structural Engineering', 'Environmental Engineering', 'Architecture'],
      otherSubjects: ['Mathematics', 'Physics', 'Design & Technology'],
    },
    description:
      'Civil engineers plan, design, and oversee the construction of infrastructure — roads, bridges, dams, tunnels, and buildings that form the backbone of modern society.',
  },

  // ── Education ─────────────────────────────────────────────
  {
    id: 'teacher',
    title: 'Teacher / Educator',
    aliases: ['teacher', 'educator', 'lecturer', 'tutor', 'professor', 'teaching', 'education', 'school teacher', 'secondary teacher'],
    category: 'Education',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches document production, presentation design, data handling, and digital communication — core tools for classroom teaching. Creating lesson materials, tracking student data, building presentations, and communicating with parents and staff are all practical ICT skills used by teachers every day.',
    skillsApplied: [
      'Presentation design (ICT)',
      'Document production (ICT)',
      'Spreadsheet data tracking (ICT)',
      'Digital communication (ICT)',
      'Web content & research (ICT)',
      'Data management & reporting (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Your subject specialism',
      universityCourses: ['Education', 'PGCE', 'Bachelor of Education', 'Subject specialism + teaching qualification'],
      otherSubjects: ['English', 'Psychology', 'Any subject you want to teach'],
    },
    description:
      'Teachers educate and inspire the next generation — designing lessons, assessing progress, and helping students develop knowledge, skills, and confidence across all subjects.',
  },
  {
    id: 'edtech-developer',
    title: 'EdTech Developer',
    aliases: ['edtech', 'educational technology', 'edtech developer', 'learning platform developer', 'lms developer', 'e-learning developer', 'instructional technologist'],
    category: 'Education',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches programming, algorithm design, databases, and web technologies — the technical foundation for building educational platforms, apps, and learning management systems. Creating interactive learning tools and data-driven personalisation systems requires the exact programming skills taught in CS.',
    skillsApplied: [
      'Python programming',
      'Algorithm design',
      'Database design & SQL',
      'Web technologies',
      'Data analysis',
      'Computational thinking',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'Educational Technology', 'Software Engineering', 'Instructional Design'],
      otherSubjects: ['Mathematics', 'Psychology', 'Business Studies'],
    },
    description:
      'EdTech developers build the digital platforms, apps, and tools that power modern learning — from school management systems and online courses to AI tutors and adaptive learning software.',
  },

  // ── Technology (continued) ────────────────────────────────
  {
    id: 'robotics-engineer',
    title: 'Robotics Engineer',
    aliases: ['robotics engineer', 'robotics', 'robot programmer', 'automation engineer', 'mechatronics engineer', 'industrial automation', 'ros developer'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 directly covers robotics and automated systems, Boolean logic, hardware architecture, and algorithm design — the exact topics that underpin programming and designing robots. Embedded systems, sensors, and actuator logic all rest on the computational foundations taught in CS.',
    skillsApplied: [
      'Robotics & automated systems (CS)',
      'Boolean logic & gates',
      'Hardware & embedded systems',
      'Algorithm design & control flow',
      'Programming fundamentals',
      'Computational thinking',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Robotics', 'Mechatronics', 'Electrical Engineering', 'Computer Science', 'Aerospace Engineering'],
      otherSubjects: ['Mathematics', 'Physics', 'Design & Technology'],
    },
    description:
      'Robotics engineers design, build, and program robots and automated systems — from industrial assembly arms and surgical robots to autonomous vehicles and drones.',
  },
  {
    id: 'penetration-tester',
    title: 'Penetration Tester',
    aliases: ['penetration tester', 'pen tester', 'ethical hacker', 'security researcher', 'red team', 'bug bounty hunter', 'vulnerability researcher'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers cybersecurity in depth — threats, vulnerabilities, encryption, network protocols, and defensive measures. You also learn how computers and networks work at a low level, which is essential for finding and exploiting security weaknesses ethically. This is the most directly relevant IGCSE for a career in ethical hacking.',
    skillsApplied: [
      'Cybersecurity threats & vulnerabilities (CS)',
      'Encryption & security protocols (CS)',
      'Network architecture & protocols (CS)',
      'Algorithm design & logical thinking',
      'Python programming (automation/scripting)',
      'Operating systems & hardware knowledge',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Cybersecurity', 'Computer Science', 'Information Security', 'Ethical Hacking'],
      otherSubjects: ['Mathematics', 'Physics'],
    },
    description:
      'Penetration testers are hired to legally hack into systems — finding vulnerabilities before real attackers do, and reporting how organisations can fix them.',
  },
  {
    id: 'product-manager',
    title: 'Product Manager',
    aliases: ['product manager', 'product owner', 'pm', 'product director', 'head of product', 'digital product manager', 'tech product manager'],
    category: 'Technology',
    recommendation: 'Both',
    recommendationReason:
      "CS 0478 gives you the technical literacy to work with engineering teams — understanding how software is built, what's feasible, and how to spec features precisely. ICT 0417 gives you the business systems thinking, communication, and data analysis skills to understand user needs and stakeholder priorities. Great product managers need both.",
    skillsApplied: [
      'Technical literacy & systems thinking (CS)',
      'Data analysis & reporting (ICT)',
      'Communication & presentation (ICT)',
      'Understanding software development (CS)',
      'Spreadsheet modelling (ICT)',
      'Document production (ICT)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science or Business Studies',
      universityCourses: ['Computer Science', 'Business Information Systems', 'Engineering', 'Psychology', 'Management'],
      otherSubjects: ['Business Studies', 'Mathematics', 'Psychology'],
    },
    description:
      'Product managers define what gets built and why — sitting at the intersection of technology, business, and user experience to guide software products from idea to launch.',
  },

  // ── Business & Finance (continued) ───────────────────────
  {
    id: 'marketing-manager',
    title: 'Marketing Manager',
    aliases: ['marketing manager', 'marketing', 'brand manager', 'marketing director', 'growth manager', 'product marketing', 'marketing analyst'],
    category: 'Business & Finance',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches digital communication, web publishing, data analysis, spreadsheet modelling, and presenting information — the daily toolkit of a marketing manager. From managing campaign data in spreadsheets to creating digital content and analysing audience metrics, ICT maps directly to modern marketing practice.',
    skillsApplied: [
      'Digital communication & publishing (ICT)',
      'Spreadsheet data analysis (ICT)',
      'Presentation design (ICT)',
      'Web content & online tools (ICT)',
      'Data-driven reporting (ICT)',
      'Working with images & media (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Business Studies',
      universityCourses: ['Marketing', 'Business Administration', 'Communications', 'Digital Marketing'],
      otherSubjects: ['Business Studies', 'English', 'Economics'],
    },
    description:
      'Marketing managers plan and execute campaigns that grow brand awareness and drive sales — using data, creativity, and digital tools to reach the right audiences.',
  },
  {
    id: 'actuary',
    title: 'Actuary',
    aliases: ['actuary', 'actuarial analyst', 'insurance analyst', 'risk analyst', 'actuarial science', 'pricing analyst'],
    category: 'Business & Finance',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 builds strong algorithm design, logical reasoning, data representation, and programming skills — the computational foundation actuaries need for building risk models and running statistical simulations. The mathematical rigour of CS problem-solving is directly applicable to actuarial calculations.',
    skillsApplied: [
      'Algorithm design & logical reasoning',
      'Data representation & analysis',
      'Python programming (statistical modelling)',
      'Problem decomposition',
      'Computational thinking',
      'Database & data structures',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Mathematics and Further Mathematics',
      universityCourses: ['Actuarial Science', 'Mathematics', 'Statistics', 'Financial Mathematics'],
      otherSubjects: ['Mathematics', 'Further Mathematics', 'Economics'],
    },
    description:
      'Actuaries use mathematics and statistics to assess financial risk — helping insurance companies, pension funds, and banks calculate the probability and cost of future events.',
  },
  {
    id: 'hr-manager',
    title: 'HR Manager',
    aliases: ['hr manager', 'human resources', 'hr director', 'people manager', 'talent manager', 'hr business partner', 'people and culture'],
    category: 'Business & Finance',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches database management, spreadsheet tracking, document production, and digital communication — the practical tools HR managers use daily for employee records, payroll data, contract documents, and workforce reporting. Strong ICT skills are essential for managing HR information systems.',
    skillsApplied: [
      'Database & records management (ICT)',
      'Spreadsheet modelling (ICT)',
      'Document production (ICT)',
      'Digital communication (ICT)',
      'Data reporting & analysis (ICT)',
      'Information management systems (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Business Studies',
      universityCourses: ['Human Resource Management', 'Business Administration', 'Psychology', 'Organisational Behaviour'],
      otherSubjects: ['Business Studies', 'Psychology', 'English'],
    },
    description:
      'HR managers recruit, develop, and look after an organisation\'s people — handling hiring, contracts, performance reviews, wellbeing, and workplace culture.',
  },

  // ── Law & Government (continued) ─────────────────────────
  {
    id: 'intelligence-analyst',
    title: 'Intelligence Analyst',
    aliases: ['intelligence analyst', 'intelligence officer', 'security analyst', 'threat intelligence', 'national security', 'government analyst', 'signals intelligence'],
    category: 'Law & Government',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers networks, encryption, cybersecurity, data representation, and algorithm design — the technical foundations of signals intelligence and cyber threat analysis. Understanding how communication systems work and how data can be intercepted or secured is central to modern intelligence work.',
    skillsApplied: [
      'Cybersecurity & network analysis (CS)',
      'Encryption & cryptography concepts (CS)',
      'Data representation & analysis',
      'Algorithm design & logical reasoning',
      'Network protocols & architecture (CS)',
      'Problem decomposition',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'Cybersecurity', 'International Relations', 'Mathematics', 'Politics'],
      otherSubjects: ['Mathematics', 'Geography', 'History', 'Politics'],
    },
    description:
      'Intelligence analysts gather, process, and interpret data from multiple sources to identify threats and advise government and security agencies on national and cyber security.',
  },

  // ── Creative & Media (continued) ─────────────────────────
  {
    id: 'film-director',
    title: 'Film / TV Director',
    aliases: ['film director', 'director', 'tv director', 'video director', 'filmmaker', 'cinema', 'television producer', 'content director'],
    category: 'Creative & Media',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 covers digital multimedia, video and audio editing tools, presentation design, and digital publishing — the practical creative toolkit of a film and TV director. Understanding how digital media is captured, edited, and distributed across platforms is central to modern filmmaking.',
    skillsApplied: [
      'Working with video & multimedia (ICT)',
      'Presentation & visual storytelling (ICT)',
      'Digital tools & software (ICT)',
      'Audio & image editing (ICT)',
      'Digital publishing & distribution (ICT)',
      'Document production & storyboarding (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Media Studies or Art & Design',
      universityCourses: ['Film Studies', 'Media Production', 'Television Production', 'Creative Arts', 'Digital Media'],
      otherSubjects: ['Art & Design', 'English', 'Media Studies'],
    },
    description:
      'Film and TV directors bring stories to life — overseeing the creative vision of productions from pre-production planning through filming and post-production editing.',
  },
  {
    id: 'music-producer',
    title: 'Music Producer',
    aliases: ['music producer', 'music production', 'audio engineer', 'sound designer', 'recording engineer', 'beat maker', 'dj', 'music technology'],
    category: 'Creative & Media',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 covers digital audio tools, multimedia software, file management, and digital publishing — directly applicable to music production. Modern music production is entirely software-driven, using DAWs (Digital Audio Workstations) to record, edit, mix, and distribute music.',
    skillsApplied: [
      'Working with audio & multimedia (ICT)',
      'Digital tools & software (ICT)',
      'File management & organisation (ICT)',
      'Digital publishing & distribution (ICT)',
      'Presentation & branding (ICT)',
      'Working with images & media (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Music Technology or Music',
      universityCourses: ['Music Production', 'Audio Engineering', 'Music Technology', 'Sound Design', 'Creative Arts'],
      otherSubjects: ['Music', 'Art & Design', 'Physics (acoustics)'],
    },
    description:
      'Music producers create, record, and mix music tracks — working with artists in the studio and using digital audio workstations to shape the sound of songs and albums.',
  },

  // ── Engineering (continued) ───────────────────────────────
  {
    id: 'aerospace-engineer',
    title: 'Aerospace Engineer',
    aliases: ['aerospace engineer', 'aerospace engineering', 'aeronautical engineer', 'aviation engineer', 'space engineer', 'satellite engineer', 'rocket scientist'],
    category: 'Engineering',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers algorithm design, robotics, automated systems, Boolean logic, and hardware — the computational core of modern aerospace engineering. Flight control systems, satellite software, navigation algorithms, and simulation tools all depend on the computational thinking and systems knowledge taught in CS.',
    skillsApplied: [
      'Algorithm design & control systems',
      'Robotics & automated systems',
      'Boolean logic & hardware',
      'Data representation & binary',
      'Embedded systems programming',
      'Computational thinking & simulation',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Mathematics and Physics',
      universityCourses: ['Aerospace Engineering', 'Aeronautical Engineering', 'Mechanical Engineering', 'Space Engineering'],
      otherSubjects: ['Mathematics', 'Physics', 'Further Mathematics'],
    },
    description:
      'Aerospace engineers design and build aircraft, spacecraft, satellites, and missiles — pushing the boundaries of what can fly, how efficiently, and how safely.',
  },
  {
    id: 'chemical-engineer',
    title: 'Chemical Engineer',
    aliases: ['chemical engineer', 'chemical engineering', 'process engineer', 'petroleum engineer', 'materials engineer', 'refinery engineer'],
    category: 'Engineering',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 builds algorithm design, data modelling, and computational thinking skills used in process simulation and plant optimisation software. Modern chemical engineering relies heavily on computational tools to model reactions, optimise processes, and control automated manufacturing systems.',
    skillsApplied: [
      'Algorithm design & process modelling',
      'Data representation & analysis',
      'Computational thinking',
      'Logical reasoning & problem solving',
      'Systems design & control',
      'Programming for simulation',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Chemistry and Mathematics',
      universityCourses: ['Chemical Engineering', 'Process Engineering', 'Materials Science', 'Petroleum Engineering'],
      otherSubjects: ['Chemistry', 'Mathematics', 'Physics', 'Biology'],
    },
    description:
      'Chemical engineers design and optimise industrial processes that transform raw materials into useful products — from fuels and pharmaceuticals to food, plastics, and semiconductors.',
  },

  // ── Healthcare (continued) ────────────────────────────────
  {
    id: 'psychologist',
    title: 'Psychologist / Counsellor',
    aliases: ['psychologist', 'counsellor', 'therapist', 'mental health counsellor', 'clinical psychologist', 'psychiatrist', 'counselor', 'psychology'],
    category: 'Healthcare',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches data management, document production, communication systems, and presenting information to clients and stakeholders — practical skills used daily in therapeutic practice. Managing patient records, producing reports, and using digital communication tools are all covered in ICT. Some psychologists also use data analysis tools to process research findings.',
    skillsApplied: [
      'Data management & record keeping (ICT)',
      'Document production & report writing (ICT)',
      'Digital communication (ICT)',
      'Spreadsheet data analysis (ICT)',
      'Presentation design (ICT)',
      'Information management (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Psychology or Biology',
      universityCourses: ['Psychology', 'Clinical Psychology', 'Counselling', 'Neuroscience', 'Social Work'],
      otherSubjects: ['Biology', 'Sociology', 'English', 'Mathematics'],
    },
    description:
      'Psychologists and counsellors study and support mental health — helping individuals understand their thoughts, behaviours, and emotions through therapy, research, and assessment.',
  },

  // ── Science (continued) ───────────────────────────────────
  {
    id: 'mathematician-statistician',
    title: 'Mathematician / Statistician',
    aliases: ['mathematician', 'statistician', 'data statistician', 'quantitative analyst', 'quant', 'mathematical modeller', 'operations researcher'],
    category: 'Science',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 builds algorithm design, data representation, logical reasoning, and programming — the computational tools that modern mathematicians and statisticians use to model complex systems, run simulations, and process large datasets. Python and algorithmic thinking are standard in applied mathematics and statistics.',
    skillsApplied: [
      'Algorithm design & logic',
      'Python programming for computation',
      'Data representation & structures',
      'Problem decomposition',
      'Computational thinking',
      'Binary & hexadecimal number systems',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Mathematics and Further Mathematics',
      universityCourses: ['Mathematics', 'Statistics', 'Actuarial Science', 'Physics', 'Computer Science'],
      otherSubjects: ['Mathematics', 'Further Mathematics', 'Physics'],
    },
    description:
      'Mathematicians and statisticians develop models and methods to solve real-world problems — from predicting economic trends and optimising logistics to analysing clinical trial data.',
  },
  {
    id: 'sports-scientist',
    title: 'Sports Scientist / Analyst',
    aliases: ['sports scientist', 'sports analyst', 'performance analyst', 'sports data analyst', 'fitness scientist', 'athletic coach', 'sports performance'],
    category: 'Science',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches data analysis, algorithm design, and programming — skills now central to sports science. Performance analysts use Python and statistical software to track athlete metrics, model training loads, and provide data-driven coaching insights. Computational thinking directly applies to game analysis and performance optimisation.',
    skillsApplied: [
      'Data analysis & algorithm design',
      'Python programming for analytics',
      'Problem decomposition',
      'Data representation & statistics',
      'Computational thinking',
      'Logical reasoning',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Physical Education or Biology',
      universityCourses: ['Sports Science', 'Sports Analytics', 'Exercise Science', 'Biomechanics', 'Data Science'],
      otherSubjects: ['Physical Education', 'Biology', 'Mathematics'],
    },
    description:
      'Sports scientists and analysts use data and physiological science to improve athlete performance — analysing movement, tracking fitness metrics, and designing evidence-based training programmes.',
  },
  {
    id: 'research-scientist',
    title: 'Research Scientist',
    aliases: ['research scientist', 'scientist', 'researcher', 'lab scientist', 'scientific researcher', 'biologist', 'chemist', 'physicist'],
    category: 'Science',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches data analysis, algorithm design, programming, and computational thinking — increasingly essential in modern research. Whether analysing biological sequences, modelling physical systems, or processing experimental data, computational tools are now central to every scientific discipline.',
    skillsApplied: [
      'Algorithm design & data processing',
      'Python programming for data analysis',
      'Logical reasoning & problem solving',
      'Data representation & statistics concepts',
      'Computational modelling',
      'Systematic problem decomposition',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Biology, Chemistry, Physics, or Mathematics',
      universityCourses: ['Biochemistry', 'Physics', 'Chemistry', 'Biology', 'Computational Biology', 'Neuroscience'],
      otherSubjects: ['Biology', 'Chemistry', 'Physics', 'Mathematics'],
    },
    description:
      'Research scientists investigate the natural world — running experiments, analysing data, and publishing discoveries across fields from medicine and climate science to physics and materials.',
  },
  {
    id: 'environmental-scientist',
    title: 'Environmental Scientist',
    aliases: ['environmental scientist', 'environmental science', 'climate scientist', 'ecologist', 'sustainability analyst', 'environmental consultant', 'climate change analyst'],
    category: 'Science',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches data analysis, algorithm design, and simulation — tools environmental scientists use to model climate systems, analyse pollution data, and predict environmental change. Python programming and computational thinking are now standard in environmental research and policy analysis.',
    skillsApplied: [
      'Data analysis & algorithm design',
      'Python programming for data processing',
      'Computational modelling & simulation',
      'Problem decomposition',
      'Logical reasoning',
      'Data representation & statistics',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Biology, Chemistry, or Geography',
      universityCourses: ['Environmental Science', 'Climate Science', 'Ecology', 'Geography', 'Environmental Engineering'],
      otherSubjects: ['Biology', 'Geography', 'Chemistry', 'Mathematics'],
    },
    description:
      'Environmental scientists study and protect the natural world — monitoring climate change, assessing pollution, and providing data-driven recommendations for sustainability policy.',
  },

  // ── Marine & Ocean Sciences ───────────────────────────────
  {
    id: 'marine-biologist',
    title: 'Marine Biologist',
    aliases: ['marine biologist', 'marine biology', 'ocean biologist', 'marine scientist', 'coral reef scientist', 'marine ecologist', 'marine researcher'],
    category: 'Marine & Ocean',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches data analysis, algorithm design, and programming — tools marine biologists now use routinely to analyse oceanographic datasets, model species populations, and process sensor data from underwater monitoring equipment. Computational biology is central to modern marine research.',
    skillsApplied: [
      'Data analysis & algorithm design',
      'Python programming for research',
      'Computational modelling',
      'Data representation & statistics',
      'Problem decomposition',
      'Logical reasoning',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Biology and Chemistry',
      universityCourses: ['Marine Biology', 'Oceanography', 'Environmental Science', 'Biology', 'Aquatic Sciences'],
      otherSubjects: ['Biology', 'Chemistry', 'Geography', 'Mathematics'],
    },
    description:
      'Marine biologists study ocean life — from coral reefs and fish populations to whale migrations and deep-sea creatures — to understand and protect our marine ecosystems.',
  },
  {
    id: 'oceanographer',
    title: 'Oceanographer',
    aliases: ['oceanographer', 'oceanography', 'physical oceanographer', 'chemical oceanographer', 'ocean scientist', 'marine geologist', 'hydrographer'],
    category: 'Marine & Ocean',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 builds computational thinking, data processing, and algorithm design skills essential for analysing ocean data — temperature readings, current models, sonar data, and satellite imagery. Oceanographers use Python and simulation software daily to model ocean systems and predict climate impacts.',
    skillsApplied: [
      'Algorithm design & data processing',
      'Python programming for data modelling',
      'Computational simulation',
      'Data representation & analysis',
      'Systems thinking',
      'Logical reasoning',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Physics, Chemistry, or Mathematics',
      universityCourses: ['Oceanography', 'Marine Science', 'Physical Geography', 'Environmental Engineering', 'Geophysics'],
      otherSubjects: ['Physics', 'Chemistry', 'Geography', 'Mathematics'],
    },
    description:
      'Oceanographers study the physical, chemical, and biological properties of the ocean — mapping currents, measuring sea temperatures, and modelling how oceans drive global climate systems.',
  },
  {
    id: 'aquaculture-specialist',
    title: 'Aquaculture Specialist',
    aliases: ['aquaculture', 'fish farmer', 'aquaculture specialist', 'aquaculture manager', 'fisheries officer', 'fisheries scientist', 'fish farming', 'mariculture'],
    category: 'Marine & Ocean',
    recommendation: 'Both',
    recommendationReason:
      "CS 0478 provides data analysis and systems thinking for monitoring water quality, fish health data, and automated feeding systems. ICT 0417 covers spreadsheet tracking and database management — used to manage production records, inventory, and regulatory reporting. Modern aquaculture operations run on both technical systems and digital business tools.",
    skillsApplied: [
      'Data monitoring & analysis (CS)',
      'Automated systems concepts (CS)',
      'Spreadsheet & database management (ICT)',
      'Record keeping & reporting (ICT)',
      'Problem solving & systems thinking (CS)',
      'Information management (ICT)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Biology or Environmental Science',
      universityCourses: ['Aquaculture', 'Marine Biology', 'Fisheries Science', 'Environmental Management', 'Food Science'],
      otherSubjects: ['Biology', 'Chemistry', 'Geography', 'Business Studies'],
    },
    description:
      'Aquaculture specialists farm fish, shellfish, and seaweed in controlled ocean or land-based environments — a vital industry for food security and sustainable protein production in island nations.',
  },
  {
    id: 'marine-engineer',
    title: 'Marine Engineer',
    aliases: ['marine engineer', 'ship engineer', 'naval engineer', 'offshore engineer', 'vessel engineer', 'maritime engineer', 'naval architect'],
    category: 'Marine & Ocean',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers embedded systems, robotics, Boolean logic, hardware architecture, and algorithm design — the computational foundation of modern marine engineering. Ships and offshore platforms run on complex automated control systems, navigation computers, and sensor networks built on these principles.',
    skillsApplied: [
      'Embedded systems & hardware (CS)',
      'Robotics & automated systems (CS)',
      'Boolean logic & control systems',
      'Algorithm design',
      'Data representation & binary',
      'Systems architecture',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Mathematics and Physics',
      universityCourses: ['Marine Engineering', 'Naval Architecture', 'Mechanical Engineering', 'Ocean Engineering', 'Offshore Engineering'],
      otherSubjects: ['Mathematics', 'Physics', 'Design & Technology'],
    },
    description:
      'Marine engineers design, build, and maintain the engines, propulsion systems, and onboard technology that keep ships, submarines, and offshore platforms running safely at sea.',
  },
  {
    id: 'maritime-officer',
    title: 'Maritime Officer / Ship Captain',
    aliases: ['ship captain', 'maritime officer', 'deck officer', 'seafarer', 'navigator', 'first mate', 'marine pilot', 'port captain', 'coastguard officer'],
    category: 'Marine & Ocean',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches networks, GPS and communication systems, data representation, and algorithm-based navigation logic — all directly applicable to modern ship navigation and maritime operations. Electronic chart systems, AIS (Automatic Identification Systems), and vessel traffic management all run on the network and data principles taught in CS.',
    skillsApplied: [
      'Network & communication systems (CS)',
      'Data representation & signals',
      'Algorithm-based navigation logic',
      'Systems thinking',
      'Logical problem solving',
      'Hardware & embedded systems (CS)',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Mathematics and Physics',
      universityCourses: ['Maritime Studies', 'Nautical Science', 'Marine Transportation', 'Merchant Navy Training'],
      otherSubjects: ['Mathematics', 'Physics', 'Geography'],
    },
    description:
      'Maritime officers and ship captains command vessels at sea — navigating cargo ships, ferries, patrol boats, and research vessels using electronic navigation systems and seamanship expertise.',
  },
  {
    id: 'conservation-officer',
    title: 'Conservation Officer / Wildlife Ranger',
    aliases: ['conservation officer', 'wildlife ranger', 'park warden', 'nature reserve manager', 'conservation manager', 'wildlife officer', 'marine park officer', 'reef manager'],
    category: 'Marine & Ocean',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches data management, digital communication, record-keeping, and presenting information to stakeholders — tools conservation officers use to document wildlife populations, report to government agencies, manage nature reserve records, and communicate conservation findings to the public and policymakers.',
    skillsApplied: [
      'Data management & record keeping (ICT)',
      'Spreadsheet tracking & analysis (ICT)',
      'Document production & reporting (ICT)',
      'Digital communication (ICT)',
      'Presentation & stakeholder reporting (ICT)',
      'Information management (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Biology or Environmental Science',
      universityCourses: ['Conservation Biology', 'Wildlife Management', 'Environmental Science', 'Marine Conservation', 'Ecology'],
      otherSubjects: ['Biology', 'Geography', 'Chemistry'],
    },
    description:
      'Conservation officers and wildlife rangers protect natural habitats and endangered species — monitoring ecosystems, enforcing environmental laws, and managing national parks and marine reserves.',
  },

  // ── Hospitality & Tourism ─────────────────────────────────
  {
    id: 'hotel-manager',
    title: 'Hotel Manager',
    aliases: ['hotel manager', 'hospitality manager', 'resort manager', 'general manager hotel', 'hotel director', 'accommodation manager', 'lodge manager'],
    category: 'Hospitality & Tourism',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches database management, spreadsheet analysis, document production, digital communication, and online booking systems — the daily operational toolkit of a hotel manager. Managing reservations, tracking occupancy data, producing financial reports, and communicating with guests and suppliers all draw directly on ICT skills.',
    skillsApplied: [
      'Database & booking systems (ICT)',
      'Spreadsheet financial tracking (ICT)',
      'Document production (ICT)',
      'Digital communication (ICT)',
      'Data analysis & reporting (ICT)',
      'Information management (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Business Studies',
      universityCourses: ['Hospitality Management', 'Hotel Management', 'Tourism Management', 'Business Administration'],
      otherSubjects: ['Business Studies', 'Economics', 'English', 'French'],
    },
    description:
      'Hotel managers oversee every aspect of a hotel or resort — from guest experience and staff management to budgets, bookings, and maintenance — ensuring every stay exceeds expectations.',
  },
  {
    id: 'tourism-manager',
    title: 'Tourism Manager / Travel Agent',
    aliases: ['tourism manager', 'travel agent', 'tour operator', 'tourism officer', 'destination manager', 'travel coordinator', 'tour guide', 'tourism developer'],
    category: 'Hospitality & Tourism',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 covers digital communication, web content, online booking platforms, spreadsheet tracking, and data management — exactly the tools tourism managers use to coordinate tours, manage travel bookings, build itineraries, and market destinations online. Digital platforms now drive most tourism business.',
    skillsApplied: [
      'Digital communication & web tools (ICT)',
      'Spreadsheet booking & tracking (ICT)',
      'Document production (ICT)',
      'Online platform management (ICT)',
      'Data management & reporting (ICT)',
      'Presentation & marketing (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Business Studies or Geography',
      universityCourses: ['Tourism Management', 'Hospitality & Tourism', 'Business Administration', 'Event Management'],
      otherSubjects: ['Business Studies', 'Geography', 'English', 'French'],
    },
    description:
      'Tourism managers and travel agents design and sell travel experiences — coordinating tours, managing bookings, and promoting destinations to visitors from around the world.',
  },
  {
    id: 'chef',
    title: 'Chef / Culinary Arts',
    aliases: ['chef', 'cook', 'head chef', 'executive chef', 'sous chef', 'pastry chef', 'culinary artist', 'restaurant chef', 'resort chef'],
    category: 'Hospitality & Tourism',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches spreadsheet management, stock tracking, costing systems, document production, and digital communication — the practical business tools behind running a professional kitchen. Chefs use digital tools to manage ingredient orders, calculate food costs, track stock levels, and create menus and recipes in professional formats.',
    skillsApplied: [
      'Spreadsheet stock & cost tracking (ICT)',
      'Document production & menu design (ICT)',
      'Digital communication with suppliers (ICT)',
      'Data management & ordering systems (ICT)',
      'Presentation design (ICT)',
      'Information management (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Business Studies or Food Technology',
      universityCourses: ['Culinary Arts', 'Hospitality Management', 'Food Science', 'Nutrition'],
      otherSubjects: ['Business Studies', 'Biology', 'Chemistry', 'French'],
    },
    description:
      'Chefs create and prepare food in restaurants, hotels, and resorts — combining culinary creativity, precise technique, and kitchen management skills to deliver exceptional dining experiences.',
  },
  {
    id: 'event-manager',
    title: 'Event Manager',
    aliases: ['event manager', 'events coordinator', 'wedding planner', 'event planner', 'conference organiser', 'festival manager', 'event director'],
    category: 'Hospitality & Tourism',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches spreadsheet project tracking, document production, digital communication, presentation design, and database management — all critical for coordinating complex events. Event managers juggle timelines, budgets, supplier lists, and guest databases using exactly the digital tools covered in ICT.',
    skillsApplied: [
      'Spreadsheet budget & timeline tracking (ICT)',
      'Document production & planning (ICT)',
      'Digital communication (ICT)',
      'Presentation design (ICT)',
      'Database & guest management (ICT)',
      'Online platform management (ICT)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Business Studies',
      universityCourses: ['Event Management', 'Hospitality Management', 'Tourism Management', 'Business Administration', 'Marketing'],
      otherSubjects: ['Business Studies', 'English', 'Economics'],
    },
    description:
      'Event managers plan and deliver everything from weddings and conferences to music festivals and corporate retreats — coordinating venues, suppliers, staff, and guests to create seamless experiences.',
  },
]
