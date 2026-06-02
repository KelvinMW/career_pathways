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
]
