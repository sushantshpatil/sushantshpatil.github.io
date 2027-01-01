// All the site's content lives here. Edit this file to update the site.

export interface Role {
  id: string
  product: string
  title: string
  employer: string
  start: string // YYYY-MM
  end: string | null // null = present
  summary: string
  points: string[]
  skills: string[]
}

export const person = {
  name: 'Sushant Patil',
  title: 'Principal Software Engineer',
  location: 'Pune, Maharashtra, India',
  email: 'Sushantshpatil@outlook.com',
  linkedin: 'https://www.linkedin.com/in/sushantshpatil/',
  // Left empty so bots can't collect it. Add '+91 ...' to show it in Contact.
  phone: '',
  intro:
    '8+ years in front-end and full-stack development. I lead front-end teams, build responsive web applications and admin platforms, and work directly with clients from requirements through release.',
}

const SPRING = 'Spring Computing Technologies Pvt Ltd'
const SANKEY = 'Sankey Solutions Pvt Ltd'

// Newest first.
export const roles: Role[] = [
  {
    id: 'hiring',
    product: 'Hiring Platform',
    title: 'Principal Software Engineer',
    employer: SPRING,
    start: '2026-11',
    end: null,
    summary: 'Built the complete admin panel in Next.js, delivered as a white-labelled product with custom themes.',
    points: [
      'Built the complete admin panel with Next.js, React and TypeScript, working with Node.js.',
      'Delivered the authentication, dashboard, batches, assessments, teams and positions, and question management modules.',
      'Built report generation with CSV export for candidate, report and batch results.',
      'Built the UI with Material UI and custom themes, and delivered the application as a white-labelled product.',
      'Use Claude Code and Claude AI as part of the development workflow.',
      'Wrote unit and component tests with Jest, Vitest and React Testing Library.',
    ],
    skills: ['Next.js', 'React JS', 'TypeScript', 'Node.js', 'Material UI', 'React Testing Library', 'Jest', 'Vitest', 'Claude Code', 'Claude AI'],
  },
  {
    id: 'ev',
    product: 'EV Charge and Parking System',
    title: 'Senior Software Engineer',
    employer: SPRING,
    start: '2024-09',
    end: '2026-10',
    summary: 'Led a front-end team of 4 engineers and built role-based access control for the application.',
    points: [
      'Led a front-end team of 4 engineers.',
      'Built role-based access control for the application.',
      'Developed the application in React JS with TypeScript.',
      'Introduced Tailwind CSS to the project.',
      'Defined schemas and validation with zod and react-hook-form.',
      'Tested UI components with Jest, Vitest and React Testing Library.',
    ],
    skills: ['React JS', 'TypeScript', 'Tailwind CSS', 'zod', 'react-hook-form', 'React Testing Library', 'Jest', 'Vitest', 'Role-based access control', 'Bitbucket', 'JIRA'],
  },
  {
    id: 'crowdfunding',
    product: 'Crowdfunding Application',
    title: 'Senior Software Engineer',
    employer: SPRING,
    start: '2023-01',
    end: '2024-09',
    summary: 'Led front-end development and white-labelled the application for multiple brands.',
    points: [
      'Led front-end development of the web application in React JS with TypeScript.',
      'Built a responsive UI with Bootstrap and white-labelled the application for multiple brands.',
      'Served videos and images stored on AWS S3, and embedded YouTube playback with react-youtube.',
      'Set up CI/CD with Bitbucket and Azure pipelines.',
    ],
    skills: ['React JS', 'TypeScript', 'Bootstrap', 'AWS S3', 'Bitbucket Pipelines', 'Azure Pipelines', 'Bitbucket', 'JIRA'],
  },
  {
    id: 'invoice',
    product: 'Invoice and Forecasting System',
    title: 'Senior Software Engineer',
    employer: SPRING,
    start: '2022-01',
    end: '2023-01',
    summary: 'Built invoice tracking, customer and project lists, and resource allocation to projects.',
    points: [
      "Built the web application's front end in React JS with TypeScript and a responsive Bootstrap UI.",
      'Implemented customer and project lists, invoice tracking, resource allocation to projects, and notification settings.',
      'Integrated APIs with the UI and created reusable components.',
    ],
    skills: ['React JS', 'TypeScript', 'Bootstrap', 'Bitbucket', 'JIRA'],
  },
  {
    id: 'healthcare',
    product: 'Healthcare Application',
    title: 'Senior Software Engineer',
    employer: SPRING,
    start: '2020-08',
    end: '2022-01',
    summary: 'Introduced TypeScript into the project, set up CI/CD and handled daily client communication.',
    points: [
      "Developed the web application's front end in React JS with TypeScript and a responsive Bootstrap UI.",
      'Introduced TypeScript into the project.',
      'Set up CI/CD with Bitbucket and Azure pipelines.',
      'Handled day-to-day written communication with the client.',
    ],
    skills: ['React JS', 'TypeScript', 'Bootstrap', 'Bitbucket Pipelines', 'Azure Pipelines', 'Bitbucket', 'JIRA'],
  },
  {
    id: 'syfe',
    product: 'Syfe Pte. Ltd, Singapore',
    title: 'Technical Lead',
    employer: SANKEY,
    start: '2019-11',
    end: '2020-08',
    summary: 'Led a team of 5 on a mobile product, from requirement gathering to the App Store and Google Play.',
    points: [
      'Led a team of 5 on the technical side of a mobile product for a Singapore client.',
      'Worked with the customer through requirement gathering, feasibility study, documentation and development.',
      'Built biometric and Face ID authentication using React Native biometrics, which the customer highlighted for its day-to-day value.',
      'Built graphical views of wealth portfolios for analysis and visualization.',
      'Integrated Google Analytics for app statistics and Firebase for push notifications.',
      'Owned deployment to the Apple App Store and Google Play Store.',
    ],
    skills: ['React Native', 'Biometric authentication', 'Firebase', 'Push notifications', 'Google Analytics'],
  },
  {
    id: 'aharam',
    product: 'Aharam Pvt. Ltd',
    title: 'Full Stack Developer',
    employer: SANKEY,
    start: '2019-02',
    end: '2019-11',
    summary: 'Built both ends: a React Native user app, with Django and PostgreSQL behind it.',
    points: [
      'Built both front end and back end: React Native for the user app, Django for the admin application and server, PostgreSQL for the database.',
      'Used Bitbucket and GitHub for version control, and handled documentation and project management activities.',
    ],
    skills: ['React Native', 'Django', 'PostgreSQL', 'Bitbucket', 'GitHub'],
  },
  {
    id: 'uniqual',
    product: 'Uniqual Partners LLC',
    title: 'Developer',
    employer: SANKEY,
    start: '2018-08',
    end: '2019-01',
    summary: 'Automated PowerPoint with VBA macros and emailed the generated presentations over SMTP.',
    points: [
      'Developed VBA macros to automate PowerPoint.',
      'Integrated an SMTP server to send the generated presentations by email.',
      'Communicated one-to-one with the client.',
    ],
    skills: ['VBA', 'SMTP'],
  },
  {
    id: 'clinito',
    product: 'Clinito Ltd',
    title: 'Front End Developer',
    employer: SANKEY,
    start: '2018-05',
    end: '2018-08',
    summary: 'Improved the UI and performance of a healthcare and medical equipment e-commerce portal.',
    points: [
      'Enhanced the web portal of a healthcare and medical equipment e-commerce customer.',
      'Worked on UI improvements, bug fixes and performance optimization.',
    ],
    skills: [],
  },
]

export const skillGroups: { name: string; skills: string[] }[] = [
  { name: 'Front end', skills: ['React JS', 'Next.js', 'TypeScript', 'React Native', 'Material UI', 'Tailwind CSS', 'Bootstrap', 'react-hook-form', 'zod'] },
  { name: 'Back end and data', skills: ['Node.js', 'Django', 'PostgreSQL', 'Firebase'] },
  { name: 'Cloud and DevOps', skills: ['Bitbucket Pipelines', 'Azure Pipelines', 'AWS S3'] },
  { name: 'Testing', skills: ['React Testing Library', 'Jest', 'Vitest'] },
  { name: 'Tools', skills: ['Bitbucket', 'GitHub', 'JIRA', 'Google Analytics', 'Claude Code', 'Claude AI'] },
  { name: 'Other', skills: ['Role-based access control', 'Biometric authentication', 'Push notifications', 'VBA', 'SMTP'] },
]

export const leadership = [
  "Lead the internal knowledge-sharing platform Tech Talk, mentoring freshers and growing the team's knowledge base.",
  'Write project and migration documentation.',
  'Facilitate meetings and lead projects and initiatives for the department.',
]

export const certifications = [
  { name: 'Claude Academy: Claude 101', issuer: 'Anthropic', issued: 'Nov 2026', id: 'beadb7e8b06862e1c1903c3c42b99931' },
  { name: 'Top 10% Tailwind CSS Coder', issuer: 'credmark', issued: 'Jul 2025', id: 'CM-2507-9KAQSES' },
]

export const education = [
  { name: 'B.E., Computer Science and Engineering', school: 'Shivaji University, Kolhapur', year: '2018' },
  { name: 'Diploma, Computer Science and Engineering', school: 'MSBTE', year: '2015' },
]

export const languages = [
  { label: 'English', lang: 'en' },
  { label: 'हिन्दी', lang: 'hi', english: 'Hindi' },
  { label: 'मराठी', lang: 'mr', english: 'Marathi' },
]
