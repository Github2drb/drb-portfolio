/**
 * Every word on the site lives here. Edit this file, run `npm run build`, and upload the new `dist` folder.
 *
 * Source: D. Ramesh Babu's resume (Controls_resume.pdf, Nov 2026). Items marked TODO are still to be filled in;
 * a section with an empty list is hidden on the live site.
 */

import type { EliasBook, EliasLetter } from '@/components/ui/elias-author-hero'

export const PERSON = {
  fullName: 'D. Ramesh Babu',
  first: 'Ramesh',
  last: 'Babu',
  title: 'Industrial Automation | Controls | Program Leadership',
  location: 'Chennai, India',
  now: 'Manager - Controls, 3D CAD India'
}

/** Public profiles. Add more (YouTube, X, a blog) as { label, href } */
export const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mail2drb' },
  { label: 'GitHub', href: 'https://github.com/Github2drb' }
]

/**
 * Contact details shown in the Contact section. Leave a value empty ('') to hide it.
 */
export const CONTACT: { email: string; phone: string } = {
  email: 'mail2drb@gmail.com',
  phone: '+91-9500053780'
}

/** Your photo: a cut-out portrait (transparent background, cropped at the waist), e.g. /portrait.webp in public/ */
export const PORTRAIT: { src: string; alt: string; width: number; height: number } | null = null // TODO

export const INTRO = {
  roles: ['Industrial Automation', 'Controls', 'Program Leadership'],
  headline: ['26 years of', 'automation, delivered', 'on time.'],
  description:
    'I lead controls teams that design, program and commission automation for manufacturing: 50+ projects worth ₹100+ crore.'
}

export const STATS = [
  { value: '26', unit: 'years', label: 'in industrial automation and controls' },
  { value: '50+', unit: 'projects', label: 'delivered, worth ₹100+ crore' },
  { value: '18', unit: 'people', label: 'largest team led, engineers and technical staff' },
  { value: '100%', unit: 'on time', label: 'delivery record at 3D CAD and Brakes India' }
]

export const ABOUT = [
  'Results-oriented industrial automation and controls leader with 26 years of experience in PLC/HMI programming, controls engineering, project management and manufacturing automation.',
  'Today I head the Controls function at 3D CAD India, delivering 12+ automation projects worth ₹20+ crore, including global projects that need UL and CE compliance assessments. Before that I spent 20 years at Brakes India building test rigs, special-purpose machines and assembly-line automation for leading automotive manufacturers.',
  'My work spans multi-brand PLCs, SCADA/HMI, industrial networks, servo motion control, vision systems, database integration, calibration systems and smart manufacturing. Alongside the machines, I lead people: mentoring engineers, standardizing how teams build, and running knowledge-sharing and lessons-learned programs.'
]

/** The featured projects that turn in the hero's book card */
export const FEATURED_PROJECTS: EliasBook[] = [
  {
    label: 'Featured project',
    title: 'Servo press systems',
    coverLines: ['Servo', 'press', 'systems'],
    topics: ['Motion', 'Force', 'Quality'],
    art: 'press',
    colors: { cover: '#f3dfc7', type: '#171412', spine: '#ff9f80' },
    chapter: 'Brakes India',
    chapterTitle: '±0.5% force accuracy',
    text: 'High-precision servo presses for brake assembly, built on Allen Bradley PLCs with Parker and Kollmorgen servos, HBM load cells, Cognex vision and IFM RFID.'
  },
  {
    label: 'Featured project',
    title: 'RFID traceability',
    coverLines: ['RFID', 'trace-', 'ability'],
    topics: ['Industry 4.0', 'EtherCAT', 'Data'],
    art: 'rfid',
    colors: { cover: '#d2ebe3', type: '#171412', spine: '#8fcab7' },
    chapter: 'Brakes India',
    chapterTitle: '50,000+ parts a day',
    text: 'RFID-based traceability on Beckhoff EtherCAT and Allen Bradley Ethernet/IP, tracking more than 50,000 parts every day with 99.8% accuracy.'
  },
  {
    label: 'Featured project',
    title: 'IO-Link RFID conveyor',
    coverLines: ['IO-Link', 'RFID', 'conveyor'],
    topics: ['Conveyors', 'IO-Link', 'Savings'],
    art: 'rfid',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
    chapter: '3D CAD India',
    chapterTitle: '₹48 lakh saved',
    text: 'Replaced conventional DPM scanners with IO-Link RFID technology in a conveyor automation project, saving ₹48 lakh in project cost.'
  },
  {
    label: 'Featured project',
    title: 'LabVIEW data acquisition',
    coverLines: ['LabVIEW', 'data', 'acqui-', 'sition'],
    topics: ['LabVIEW', 'Mitsubishi', 'Servo'],
    art: 'signal',
    colors: { cover: '#d6e3f3', type: '#171412', spine: '#a3c8de' },
    chapter: 'Brakes India',
    chapterTitle: '25% fewer defects',
    text: 'A LabVIEW data acquisition platform integrating Mitsubishi PLC/HMI systems and Panasonic servos, contributing to a 25% reduction in quality defects.'
  },
  {
    label: 'Featured project',
    title: 'Controls Dashboard',
    coverLines: ['Controls', 'dash-', 'board'],
    topics: ['Projects', 'People', 'Skills'],
    art: 'dashboard',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' },
    chapter: '3D CAD India',
    chapterTitle: 'One view of the team',
    text: 'A centralized dashboard for project tracking, engineer management and skill-matrix monitoring, giving the controls team clear visibility and better resource use.'
  }
]

/** The note that types itself in the hero: working principles, each backed by the resume */
export const PRINCIPLES: EliasLetter = {
  eyebrow: 'Notes from the shop floor',
  greeting: 'To the next project,',
  stamp: 'Signed off',
  postmark: 'Chennai',
  seal: 'R',
  sealing: 'Signed off for the next line',
  messages: [
    'Deliver on time, every time, as on 50+ projects before.',
    'Standard PLC and HMI libraries, so every engineer builds faster.',
    'Trace parts and measure forces, so quality runs on data, not guesswork.',
    'Grow engineers into the next generation of controls leaders.'
  ],
  counter: 'Note'
}

export const EXPERIENCE = [
  {
    role: 'Manager - Controls',
    company: '3D CAD India Private Limited',
    place: 'Chennai & Bangalore',
    period: 'Apr 2025 - Present',
    points: [
      'Delivered 12+ industrial automation projects valued at ₹20+ crore with a 100% on-time record, meeting customer, quality and safety requirements.',
      'Lead a controls organization of 14 PLC programmers and 4 electrical design engineers, driving execution, capability development and performance.',
      'Architected a centralized Controls Dashboard for project tracking, engineer management and skill-matrix monitoring.',
      'Standardized PLC and HMI libraries across projects, speeding up development and spreading engineering best practice.',
      'Oversaw safety assessments for international projects to meet UL and CE certification standards.',
      'Saved ₹48 lakh by replacing conventional DPM scanners with IO-Link RFID in a conveyor automation project.',
      'Set team KPIs and performance frameworks, with career development and succession planning.'
    ]
  },
  {
    role: 'Deputy Manager - Test Rigs & SPM',
    company: 'Brakes India Private Limited',
    place: 'Chennai',
    period: 'Jan 2005 - Mar 2025',
    points: [
      'Executed 40+ automation projects worth ₹80+ crore, from concept through commissioning, with a 100% on-time record.',
      'Guided teams of 8 engineers and 12 technicians across concurrent automation, test rig and special-purpose machine programs.',
      'Engineered servo press systems with Allen Bradley PLCs, HBM load cells, Cognex vision and IFM RFID for brake assembly.',
      'Cut assembly-line cycle time by 18% through PLC optimization and process automation.',
      'Deployed RFID traceability on Beckhoff EtherCAT and Allen Bradley Ethernet/IP, tracking 50,000+ parts daily at 99.8% accuracy.',
      'Built a LabVIEW data acquisition platform with Mitsubishi PLC/HMI and Panasonic servos, contributing to a 25% reduction in defects.',
      'Implemented Cognex vision inspection that removed about 15 hours a week of manual inspection.',
      'Institutionalized calibration for load cells, LVDTs and pressure transmitters across 50+ production lines, supporting ISO compliance.',
      'Introduced GitHub-based version control for PLC software, cutting debugging effort by 40%.',
      'Delivered automation for leading automotive manufacturers including Brakes India, Ucal Fuel Systems and Rane TRW.'
    ]
  },
  {
    role: 'Senior Automation Engineer',
    company: 'Intech Systems Private Limited',
    place: 'Chennai',
    period: 'Mar 2001 - Dec 2004',
    points: [
      'Managed sales, service, installation and technical support for Omron automation products across Chennai and Pondicherry.',
      'Delivered automation solutions and troubleshooting for industrial clients, improving reliability and customer satisfaction.',
      'Provided application engineering for PLC, sensor and industrial control solutions.'
    ]
  }
]

/** Project highlights shown as cards below the hero */
export const PROJECTS = [
  {
    name: 'Servo press control systems',
    where: 'Brakes India',
    result: '±0.5% force accuracy',
    detail: 'Parker and Kollmorgen servos, HBM load cells and process amplifiers, Allen Bradley PLCs, Cognex vision, IFM RFID.',
    tags: ['Motion control', 'Allen Bradley', 'HBM']
  },
  {
    name: 'RFID traceability',
    where: 'Brakes India',
    result: '50,000+ parts a day, 99.8% accurate',
    detail: 'Traceability on Beckhoff EtherCAT and Allen Bradley Ethernet/IP.',
    tags: ['Beckhoff', 'EtherCAT', 'RFID']
  },
  {
    name: 'IO-Link RFID conveyor',
    where: '3D CAD India',
    result: '₹48 lakh saved',
    detail: 'IO-Link RFID in place of conventional DPM scanners on a conveyor automation line.',
    tags: ['IO-Link', 'RFID', 'Conveyors']
  },
  {
    name: 'Assembly-line optimization',
    where: 'Brakes India',
    result: '18% shorter cycle time',
    detail: 'PLC optimization and process automation enhancements on the assembly line.',
    tags: ['PLC', 'Cycle time']
  },
  {
    name: 'LabVIEW data acquisition',
    where: 'Brakes India',
    result: '25% fewer quality defects',
    detail: 'Mitsubishi PLC/HMI and Panasonic servos integrated with a LabVIEW DAQ platform, plus MSSQL and Python reporting.',
    tags: ['LabVIEW', 'Mitsubishi', 'Python']
  },
  {
    name: 'Vision inspection',
    where: 'Brakes India',
    result: '~15 hours a week of manual checks removed',
    detail: 'Cognex vision systems for automated quality verification.',
    tags: ['Cognex', 'Quality']
  },
  {
    name: 'Controls Dashboard',
    where: '3D CAD India',
    result: 'One view of projects, people and skills',
    detail: 'Project tracking, engineer management and skill-matrix monitoring for the controls team.',
    tags: ['Management', 'Data']
  },
  {
    name: 'PLC version control',
    where: 'Brakes India',
    result: '40% less debugging effort',
    detail: 'GitHub-based version control practices for PLC software.',
    tags: ['GitHub', 'PLC']
  }
]

export const SKILLS = [
  {
    group: 'PLC platforms',
    items: ['Allen Bradley ControlLogix', 'CompactLogix', 'MicroLogix', 'Siemens S7-300 / S7-400', 'TIA Portal', 'Mitsubishi FX / Q Series', 'GX Works', 'Beckhoff TwinCAT', 'Delta', 'Unitronics', 'Fuji']
  },
  { group: 'HMI & SCADA', items: ['Rockwell FactoryTalk View', 'Mitsubishi GT Designer', 'Siemens WinCC', 'Wonderware'] },
  { group: 'Industrial networks', items: ['Ethernet/IP', 'EtherCAT', 'Profibus', 'DeviceNet', 'Modbus TCP/IP'] },
  {
    group: 'Programming & data',
    items: ['Ladder Logic', 'Structured Text', 'FBD', 'LabVIEW', 'Python', 'MSSQL', 'GitHub', 'Bash', 'Data acquisition']
  },
  { group: 'RFID & traceability', items: ['Pepperl+Fuchs RFID', 'IFM RFID', 'Barcode scanners', 'Traceability systems'] },
  { group: 'Vision & motion', items: ['Cognex vision', 'Parker servo', 'Kollmorgen servo', 'Servo press integration'] },
  { group: 'Instrumentation', items: ['HBM load cells', 'LVDT', 'Pressure transmitters', 'Temperature sensors', 'Flow meters'] },
  { group: 'Electrical & Industry 4.0', items: ['EPLAN', 'AutoCAD Electrical', 'Commissioning', 'Manufacturing data analytics', 'Production monitoring'] }
]

export const CERTIFICATIONS = [
  { name: 'LabVIEW Core 1 & Core 2', issuer: 'National Instruments', date: 'Jun 2013' },
  { name: 'Python Programming from A-Z', issuer: 'EduSera', date: 'Jun - Aug 2024' },
  { name: 'Python Certification Course', issuer: 'Programming Hub', date: 'Jul 2024' }
]

export const EDUCATION = [
  { name: 'B.E. Computer Science (Part-time)', school: 'Madras Institute of Technology, Chennai', date: '2011' },
  { name: 'Diploma in Electrical & Electronics Engineering', school: 'Central Polytechnic, Chennai', date: '2001' }
]

/** TODO: your awards and recognitions. Example: { name: 'Best Kaizen award', from: 'Brakes India', year: '2019' } */
export const AWARDS: { name: string; from: string; year: string }[] = []

/** Hands-on learning, shown first in the Credentials section. Videos and posters live in public/media. */
export const LEARNINGS: {
  title: string
  summary: string
  video?: { src: string; poster: string; label: string; caption: string }
  /** One or more pictures, shown side by side (stacked on phones) */
  photos?: { caption: string; images: { src: string; alt: string; width: number; height: number }[] }
  lists: { heading: string; points: string[] }[]
  tags: string[]
  source?: { label: string; href: string }
}[] = [
  {
    title: 'AIOI Pick to Bin with a Siemens S7-1200 PLC',
    summary:
      'I connected an AIOI Pick to Bin system to a Siemens S7-1200 over TCP/IP, using Claude to develop the communication. The function block lets the PLC guide the operator to the right bin.',
    video: {
      src: './media/aioi-pick-to-bin.mp4',
      poster: './media/aioi-pick-to-bin.jpg',
      label: 'AIOI unit changing its display value and indicator colour',
      caption: 'In the clip: display value and indicator colour changing'
    },
    lists: [
      {
        heading: 'What the function block does',
        points: [
          'Changes the value on the LED display',
          'Changes the indicator',
          'Opens the flap so the parts can be picked'
        ]
      },
      {
        heading: 'About the AIOI system',
        points: [
          "Only the target bin's shutter opens, which prevents wrong picks",
          'Power and data share one two-core cable',
          'Lamps offer seven colours, steady or flashing',
          'One controller handles up to 5,120 shutter units'
        ]
      }
    ],
    tags: ['Siemens S7-1200', 'TCP/IP', 'Function block', 'Pick to Bin', 'Poka-yoke', 'Claude'],
    source: {
      label: 'AIOI Shutter Assortment System',
      href: 'https://en.hello-aioi.com/products/digital-picking/sas/'
    }
  },
  {
    title: 'Micro-Epsilon optoCONTROL micrometer with a Siemens S7-1200 PLC',
    summary:
      'I connected a Micro-Epsilon optoCONTROL ODC 2700 optical precision micrometer to a Siemens S7-1200 over TCP/IP. I built the function block with the help of Claude, then tested it and implemented it in equipment.',
    photos: {
      caption: 'The sensor and my function block in the PLC program. Sensor photo: Micro-Epsilon',
      images: [
        {
          src: './media/micro-epsilon-optocontrol.png',
          alt: 'optoCONTROL micrometer: a light curtain runs between two housings on a rail, with thin pins in the beam',
          width: 425,
          height: 252
        },
        {
          src: './media/odc2700-function-block.png',
          alt: 'Function block FB_ODC2700_Link with its connection settings on the left and its outputs on the right',
          width: 362,
          height: 940
        }
      ]
    },
    lists: [
      {
        heading: 'What the function block does',
        points: [
          'Connects to the sensor by IP address and port',
          'Gives the PLC the measured value in millimetres',
          'Averages readings and rejects out-of-range values and sudden jumps',
          'Retries after a fault and reports the error code'
        ]
      },
      {
        heading: 'About the sensor',
        points: [
          'Measures diameter, gap, edge and segment without contact',
          'Reads the shadow a part casts in a light curtain, so shiny and transparent parts work too',
          'Comes in 10 mm and 40 mm measuring ranges, with 10 nm resolution',
          'Has its controller built into the receiver, in an IP67 housing'
        ]
      }
    ],
    tags: ['Siemens S7-1200', 'TCP/IP', 'Function block', 'Micro-Epsilon', 'Precision measurement', 'Claude'],
    source: {
      label: 'Micro-Epsilon optoCONTROL 2700 data sheet',
      href: 'https://www.micro-epsilon.com/fileadmin/download/products/dat--optoCONTROL-2700--en.pdf'
    }
  }
]
