export type SecurityMode = 'red' | 'blue';

export interface ToolItem {
  id: string;
  name: string;
  proficiency: 'Familiar' | 'Working Knowledge' | 'Practicing';
  category: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  index: string;
  degree: string;
  institution: string;
  university?: string;
  period: string;
  metricLabel: string;
  metricValue: string;
  focusNote: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  monogram: string;
  role: string;
  period: string;
  description: string;
  scopeNote: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  tools: string[];
  classification: string;
  reportUrl: string;
  redactedPreviewLines: string[];
}

export interface VerifiedCertificate {
  id: string;
  title: string;
  organization: string;
  year: string;
  fileUrl: string;
  previewHash?: string;
  fileType: 'image' | 'pdf';
  downloadName: string;
  credentialId?: string;
  credentialLink?: string;
}

export const RESUME_FILE = {
  url: '/assets/aistudio/ruby-resume_9c573585.pdf',
  downloadName: 'Rupasri_G_Cybersecurity_Resume.pdf',
} as const;

export const HERO_MEDIA = {
  red: {
    src: '/assets/aistudio/Hooded_Hacker_with_Anonymous_Mask__1__90ae0257.png',
    alt: 'Rupasri G. in dark hoodie holding an Anonymous mask under crimson Red Team studio lighting',
    caption: 'RED TEAM LAB // OFFENSIVE OPERATIONS',
  },
  blue: {
    src: '/assets/aistudio/Blue_Cyberpunk_Masked_Portrait_3e5cb561.png',
    alt: 'Rupasri G. in dark hoodie holding an Anonymous mask under sapphire Blue Team studio lighting',
    caption: 'BLUE TEAM LAB // DEFENSIVE OPERATIONS',
  },
} as const;

export const PROFILE_INFO = {
  name: 'Rupasri G.',
  brandMark: 'RUPASRI.G',
  roles: ['Cybersecurity Researcher', 'VAPT Analyst'],
  tagline: 'Breaking the surface. Securing what matters.',
  altTagline: 'Curious mind. Offensive mindset. Defensive impact.',
  heroDescription:
    'Exploring vulnerabilities, understanding attack surfaces and building stronger digital security through hands-on research and penetration testing.',
  statusLabel: 'SYSTEM STATUS: AVAILABLE FOR OPPORTUNITIES',
  dossier: [
    { label: 'Name', value: 'Rupasri G.' },
    { label: 'Role', value: 'Cybersecurity Researcher' },
    { label: 'Specialization', value: 'VAPT' },
    { label: 'Education', value: 'B.E. Cyber Security' },
    { label: 'Location', value: 'Chennai, Tamil Nadu, India' },
    { label: 'Availability', value: 'Open to opportunities' },
  ],
  aboutParagraphs: [
    'I am Rupasri G., a Cybersecurity Researcher pursuing a B.E. in Computer Science and Engineering (Cyber Security). I have a strong interest in Vulnerability Assessment and Penetration Testing (VAPT), web application security and ethical hacking.',
    'I enjoy analysing attack surfaces, identifying potential security weaknesses, understanding vulnerabilities and documenting technical findings with practical remediation recommendations.',
    'My experience includes cybersecurity internships and hands-on security assessment activities. I am continuously expanding my knowledge of offensive security, network security and penetration-testing methodologies.',
    'My goal is to grow into a skilled cybersecurity professional who can identify security risks and contribute to building safer digital environments.',
  ],
};

export const TOOLS_LIST: ToolItem[] = [
  {
    id: 'burp-suite',
    name: 'Burp Suite',
    proficiency: 'Working Knowledge',
    category: 'Web Proxy & Interception',
    description:
      'Intercepting HTTP/S traffic, inspecting request-response flows, and probing input handling and authentication boundaries.',
  },
  {
    id: 'nmap',
    name: 'Nmap',
    proficiency: 'Working Knowledge',
    category: 'Network Discovery',
    description:
      'Host discovery, port enumeration, and service fingerprinting to map exposed network attack surfaces cleanly.',
  },
  {
    id: 'wireshark',
    name: 'Wireshark',
    proficiency: 'Working Knowledge',
    category: 'Packet Analysis',
    description:
      'Inspecting packet captures, protocol handshakes, and anomalous traffic patterns across TCP/IP and DNS layers.',
  },
  {
    id: 'nuclei',
    name: 'Nuclei',
    proficiency: 'Practicing',
    category: 'Template Scanning',
    description:
      'Running structured template-based checks for known misconfigurations, exposed endpoints, and web security issues.',
  },
  {
    id: 'linux',
    name: 'Linux',
    proficiency: 'Working Knowledge',
    category: 'Operating Environment',
    description:
      'Command-line operations, file permissions, service inspection, and security testing workflows in Linux environments.',
  },
  {
    id: 'git-github',
    name: 'Git and GitHub',
    proficiency: 'Working Knowledge',
    category: 'Version Control',
    description:
      'Managing security research notes, scripts, and project repositories with structured commits and collaboration.',
  },
  {
    id: 'python',
    name: 'Python',
    proficiency: 'Working Knowledge',
    category: 'Security Scripting',
    description:
      'Writing lightweight utility scripts for reconnaissance tasks, HTTP checks, and parsing structured assessment output.',
  },
  {
    id: 'owasp-zap',
    name: 'OWASP ZAP',
    proficiency: 'Familiar',
    category: 'DAST Testing',
    description:
      'Baseline web application scanning, passive header checks, and exploratory spidering during security reviews.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'web-security',
    title: 'Web Security',
    subtitle: 'Application & API Layer',
    items: [
      'OWASP Top 10 fundamentals',
      'Vulnerability identification',
      'Web application testing',
      'HTTP request and response analysis',
      'Authentication and authorization testing',
      'Basic API security testing',
    ],
  },
  {
    id: 'network-security',
    title: 'Network Security',
    subtitle: 'Surface & Traffic Layer',
    items: [
      'Network scanning',
      'Port enumeration',
      'Network traffic analysis',
      'TCP/IP fundamentals',
      'DNS fundamentals',
    ],
  },
  {
    id: 'penetration-testing',
    title: 'Penetration Testing',
    subtitle: 'Assessment Methodology',
    items: [
      'Reconnaissance',
      'Information gathering',
      'Vulnerability assessment',
      'Basic exploitation concepts',
      'Security testing documentation',
      'Remediation recommendations',
    ],
  },
  {
    id: 'programming-environment',
    title: 'Programming and Environment',
    subtitle: 'Tooling & Foundations',
    items: ['Python fundamentals', 'Linux', 'SQL fundamentals', 'HTML', 'Git and GitHub'],
  },
  {
    id: 'professional-skills',
    title: 'Professional Skills',
    subtitle: 'Research Mindset',
    items: [
      'Analytical thinking',
      'Critical thinking',
      'Problem-solving',
      'Attention to detail',
      'Technical documentation',
      'Research and continuous learning',
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'be-cyber',
    index: 'EDUCATION 01',
    degree: 'B.E. Computer Science and Engineering (Cyber Security)',
    institution: 'Gojan School of Business and Technology',
    university: 'Anna University',
    period: '2024–2028',
    metricLabel: 'CGPA',
    metricValue: '9.43',
    focusNote: 'Specializing in network defense, web security, and structured vulnerability research.',
  },
  {
    id: 'hsc',
    index: 'EDUCATION 02',
    degree: 'Higher Secondary Education',
    institution: 'Alpha Matriculation Higher Secondary School',
    period: '2023–2024',
    metricLabel: 'Percentage',
    metricValue: '75%',
    focusNote: 'Built core analytical, mathematical, and computing foundations prior to engineering.',
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'nalamton',
    index: 'OP-03',
    company: 'NALAMTON INFO TECH',
    monogram: 'NI',
    role: 'VAPT Research Intern',
    period: '2026',
    description:
      'Participated in web application security assessments, investigated common security weaknesses, documented technical findings and prepared reports with remediation recommendations.',
    scopeNote: 'Web Application VAPT & Remediation Reporting',
  },
  {
    id: 'kashiv',
    index: 'OP-02',
    company: 'KASHIV INFO TECH',
    monogram: 'KI',
    role: 'Cybersecurity Research Intern',
    period: '2025',
    description:
      'Analysed network and application attack surfaces using security tools, documented 25+ test cases and reproducible findings, and supported vulnerability review and remediation.',
    scopeNote: 'Attack Surface Mapping & 25+ Test Cases',
  },
  {
    id: 'vips',
    index: 'OP-01',
    company: 'VIPS TECH',
    monogram: 'VT',
    role: 'Cybersecurity Research Intern',
    period: '2024–2025',
    description:
      'Worked on web application security assessment activities, exploring potential vulnerabilities and contributing to security research and assessment documentation.',
    scopeNote: 'Web Security Assessment & Research Documentation',
  },
];

export const DEFAULT_REPORT_COUNT = '15+';

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'vips-vapt',
    index: 'PROJECT 01',
    title: 'VAPT Assessment — VIPS Tech Web Application',
    category: 'Web Application Security Assessment',
    summary:
      'Structured vulnerability assessment and penetration testing engagement examining input handling, session controls, HTTP security headers, and exposed web endpoints with actionable remediation guidance.',
    tools: ['Burp Suite', 'Nmap', 'OWASP Testing Guide'],
    classification: 'RESTRICTED // REDACTED SUMMARY',
    reportUrl: '',
    redactedPreviewLines: [
      'TARGET SCOPE: [REDACTED_ORIGIN_APP] · AUTHENTICATED & PUBLIC SURFACES',
      'METHODOLOGY: OWASP WSTG · REQUEST/RESPONSE TAMPERING · HEADER AUDIT',
      'FINDING SUMMARY: [REDACTED] INPUT VALIDATION & SESSION HARDENING NOTES',
      'REMEDIATION STATUS: DOCUMENTED WITH STEP-BY-STEP MITIGATION PATH',
    ],
  },
  {
    id: 'mustek-assessment',
    index: 'PROJECT 02',
    title: 'Web Security Assessment — Mustek India Pvt. Ltd.',
    category: 'Security Assessment',
    summary:
      'Comprehensive surface analysis focused on identifying common web security misconfigurations, transport security posture, and reproducible test cases documented for engineering review.',
    tools: ['Burp Suite', 'Nuclei', 'Wireshark'],
    classification: 'CONFIDENTIAL // SANITIZED ARCHIVE',
    reportUrl: '',
    redactedPreviewLines: [
      'TARGET SCOPE: [REDACTED_CORPORATE_PORTAL] · EXTERNAL PERIMETER',
      'METHODOLOGY: PORT ENUMERATION · HTTP HEADER & ENDPOINT INSPECTION',
      'FINDING SUMMARY: [REDACTED] CONFIGURATION REVIEW & RISK CLASSIFICATION',
      'REMEDIATION STATUS: TECHNICAL REPORT PREPARED FOR INTERNAL REVIEW',
    ],
  },
  {
    id: 'rugtek-research',
    index: 'PROJECT 03',
    title: 'Website Security Assessment — Rugtek.com',
    category: 'Website Security Research',
    summary:
      'Exploratory website security research assessing public attack surface exposure, DNS and server posture, client-side security controls, and OWASP Top 10 risk vectors.',
    tools: ['Nmap', 'Burp Suite', 'OWASP ZAP'],
    classification: 'ARCHIVE // ACCESS-CONTROLLED',
    reportUrl: '',
    redactedPreviewLines: [
      'TARGET SCOPE: RUGTEK.COM · PUBLIC WEB APPLICATION SURFACE',
      'METHODOLOGY: RECONNAISSANCE · PASSIVE & ACTIVE OWASP CHECKS',
      'FINDING SUMMARY: [REDACTED] SURFACE EXPOSURE & HARDENING RECOMMENDATIONS',
      'REMEDIATION STATUS: STRUCTURED FINDINGS LOGGED IN RESEARCH ARCHIVE',
    ],
  },
];

export const VERIFIED_CERTIFICATES: VerifiedCertificate[] = [
  {
    id: 'nalaemton-internship',
    title: 'Internship Completion Certificate (VAPT & Web Security)',
    organization: 'Nalaemton Infotech Pvt. Ltd.',
    year: '2026',
    fileUrl: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.36.20_737d76e3.jpeg',
    fileType: 'image',
    downloadName: 'Rupasri_G_Nalaemton_Internship_Certificate.jpeg',
  },
  {
    id: 'break-the-web-ctf',
    title: "Break The Web '26 — CTF Competition",
    organization: 'Nalaemton Infotech / CYQIX',
    year: '2026',
    fileUrl: '/assets/aistudio/26_Rupasri._G__2__page-0001_30ca96ae.jpg',
    fileType: 'image',
    downloadName: 'Rupasri_G_Break_The_Web_26_CTF.jpg',
  },
  {
    id: 'kaashiv-internship',
    title: 'Cyber Security Internship (Grade A)',
    organization: 'KaaShiv InfoTech',
    year: '2026',
    fileUrl: '/assets/aistudio/Screenshot_2026-01-14_200106_ec08d37e.png',
    fileType: 'image',
    downloadName: 'Rupasri_G_KaaShiv_CyberSecurity_Internship.png',
    credentialId: 'KA-MJldW',
    credentialLink: 'https://www.kaashiv.com/verify',
  },
  {
    id: 'vips-tech-internship',
    title: 'Ethical Hacking Intern Completion Certificate',
    organization: 'VIPS.Tech',
    year: '2025',
    fileUrl: '/assets/aistudio/Rupasri_page-0001_a0dc3832.jpg',
    fileType: 'image',
    downloadName: 'Rupasri_G_VIPSTech_Ethical_Hacking_Internship.jpg',
  },
  {
    id: 'edureka-internship',
    title: 'Cyber Security and Ethical Hacking Internship Program',
    organization: 'Edureka! (Veranda Enterprise)',
    year: '2025',
    fileUrl: '/assets/aistudio/certificate___1__page-0001_7de3da78.jpg',
    fileType: 'image',
    downloadName: 'Rupasri_G_Edureka_CyberSecurity_Certificate.jpg',
  },
  {
    id: 'pearson-mepro',
    title: 'MePro Level 3 Completion Certificate',
    organization: 'Pearson / Naan Mudhalvan',
    year: '2025',
    fileUrl: '/assets/aistudio/certificate___1__page-0002_d65cebab.jpg',
    fileType: 'image',
    downloadName: 'Rupasri_G_Pearson_MePro_Level3.jpg',
    credentialId: '499444',
  },
  {
    id: 'futureskills-caas',
    title: 'Content as a Service (CaaS) — Digital Fluency',
    organization: 'FutureSkills Prime',
    year: '2025',
    fileUrl: '/assets/aistudio/Screenshot_2026-02-27_203529_e55a37b8.png',
    fileType: 'image',
    downloadName: 'Rupasri_G_FutureSkills_Prime_CaaS.png',
  },
  {
    id: 'gfg-gate-set-go',
    title: 'GATE Set Go — CSE / DA (10-Week Course)',
    organization: 'GeeksforGeeks',
    year: '2025',
    fileUrl: '/assets/aistudio/8e4c3df6fc3d88a6b98abce93ff0259d_page-0001_730cb075.jpg',
    fileType: 'image',
    downloadName: 'Rupasri_G_GeeksforGeeks_GATE_Set_Go.jpg',
    credentialLink: 'https://media.geeksforgeeks.org/courses/certificates/8e4c3df6fc3d88a6b98abce93ff0259d.pdf',
  },
];

export const CONTACT_INFO = {
  email: 'rupx.21@gmail.com',
  linkedinHandle: 'rupasri-cyberlinkedin',
  linkedinUrl: 'https://www.linkedin.com/in/rupasri-cyberlinkedin',
  githubHandle: 'Rupa23-code',
  githubUrl: 'https://github.com/Rupa23-code',
  location: 'Chennai, Tamil Nadu, India',
};
