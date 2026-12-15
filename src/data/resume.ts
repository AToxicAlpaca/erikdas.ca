// Resume data shown on the home and About pages.
// Source: Erik's resume and LinkedIn profile (Dec 2026). Keep it in sync with the resume.

export interface Role {
  title: string;
  period: string;
  points: string[];
}

export interface Experience {
  org: string;
  place: string;
  period: string;
  href?: string;
  roles: Role[];
}

export const EXPERIENCE: Experience[] = [
  {
    org: 'Arbalest Rocketry',
    place: 'York University, Toronto',
    period: 'Oct 2025 to present',
    href: 'https://www.arbalestrocketry.ca/',
    roles: [
      {
        title: 'President',
        period: 'Sept 2026 to present',
        points: [
          'Lead a 65-member team and 16 project leads developing York’s first liquid-fuelled rocket, a methanol/LOX engine, for Launch Canada 2027.',
          'Run systems engineering across subsystems: track each team’s design choices and interfaces against Launch Canada DTEG requirements and internal deadlines.',
          'Coordinated the team’s first liquid engine hot fire: secured the test site, managed transport of materials and crew, directed test day and troubleshot last-minute issues.',
          'Manage safety at test events and in the workspace, including hazardous materials handling and PPE.',
          'Manage budget and records; raised $30,000 of the $65,000 Moose 1 budget through industry contacts and university support.',
        ],
      },
      {
        title: 'Aerostructures Lead',
        period: 'Oct 2025 to Aug 2026',
        points: [
          'Designed the airframe, nose cone and couplers in SolidWorks for Red Robin, a 10 ft solid-motor rocket that reached about 20,000 ft at Mach 1.3 and placed 2nd nationally in its category at Launch Canada 2026.',
          'Led composites manufacturing and post-processing of the fibreglass aerostructure, using wet layups over 3D-printed molds and mandrels.',
          'Developed the Blue Jay test rockets to test active control systems and avionics: 9 successful test flights over 6 months.',
        ],
      },
    ],
  },
  {
    org: 'Nanosatellite Research Lab',
    place: 'York University, Toronto',
    period: 'May 2026 to present',
    roles: [
      {
        title: 'Undergraduate Research Assistant',
        period: 'May 2026 to present',
        points: [
          'Refurbishing York’s satellite ground station for future CubeSat missions: antennas, rotators and software-defined radio.',
          'Supported testing and final launch preparations for a stratospheric balloon mission carrying a payload designed to detect resident space objects.',
        ],
      },
    ],
  },
  {
    org: 'MSD Machine Tool',
    place: 'CNC machine shop',
    period: 'Summer 2023',
    roles: [
      {
        title: 'Shop Floor Assistant',
        period: 'Summer 2023',
        points: [
          'Ran CNC machines and managed production orders; learned machining processes, tooling and shop practice.',
        ],
      },
    ],
  },
];

export const OTHER_EXPERIENCE: Experience[] = [
  {
    org: 'KW Premium Detailing',
    place: 'Kitchener, Ontario',
    period: 'Mar 2025 to Oct 2025',
    roles: [
      {
        title: 'Co-Owner',
        period: 'Mar 2025 to Oct 2025',
        points: [
          'Co-ran a car detailing business: scheduling, customers, website, accounting and on-site work. 35 clients and $8,000 revenue in four months.',
        ],
      },
    ],
  },
  {
    org: 'Chicopee Ski & Summer Resort',
    place: 'Kitchener, Ontario',
    period: 'Dec 2022 to Feb 2025',
    roles: [
      {
        title: 'Snowboard Instructor',
        period: 'Dec 2022 to Feb 2025',
        points: [
          'Taught on a team of nearly 200 instructors: lesson planning, skill assessments, responding to accidents and managing student safety.',
        ],
      },
    ],
  },
];

export const EDUCATION = {
  school: 'York University, Lassonde School of Engineering',
  degree: 'Bachelor of Engineering, Space Engineering',
  period: 'Sept 2025 to May 2030 (expected)',
  gpa: '8.23 / 9.00',
  coursework: [
    'Machine Elements Design',
    'Engineering Graphics & CAD Modelling',
    'Continuum Mechanics',
    'Dynamics',
    'Space Systems Engineering',
  ],
};

export const SKILLS: { area: string; items: string[] }[] = [
  {
    area: 'CAD and design',
    items: [
      'SolidWorks parts, assemblies and drawings',
      'GD&T',
      'Design for additive manufacturing',
      'Tolerancing and fits',
    ],
  },
  {
    area: 'Analysis and simulation',
    items: ['Structural stress hand calculations', 'OpenRocket flight simulation', 'Python', 'MATLAB'],
  },
  {
    area: 'Manufacturing',
    items: [
      'Fibreglass wet layup',
      '3D-printed mold and mandrel tooling',
      'FDM printing in PC and PETG-CF',
      'CNC machine operation',
      'Precision machining',
    ],
  },
];

export const CERTIFICATIONS = [
  'NAR Level 2 High-Power Rocketry',
  'Machine Shop Certified',
  'Compressed Gas Cylinder Safety',
  'Transportation of Dangerous Goods',
  'Level 1 Snowboard Instructor',
];

export const AWARDS = ['Lassonde Undergraduate Research Award (2026)', 'Summer Company Grant (2025)'];
