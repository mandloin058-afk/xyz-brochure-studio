/*
  XYZ Brochure Studio: All content is managed from this file.
  Edit this file in Cursor or VS Code to customize it for your coaching institute:
  - INSTITUTE: Default coaching details (can also be changed on the website)
  - COURSES: Course names, fees, syllabus, career roles and tools
  - TIMINGS, MODES, DOCS, FAQ, WHY: Other content
  Fee amounts, salary ranges and FAQ answers are sample values. Add your actual details.
*/

const INSTITUTE = {
  name: 'XYZ Coaching',
  tagline: 'Learn Skills, Build Your Career',
  phone: '+91 98765 43210',
  address: '',
  hours: 'Monday to Saturday, 9:00 AM to 7:00 PM',
  holdDays: 7
};

/* start = minutes from midnight. Each batch is 2 hours long. */
const TIMINGS = [
  { label: 'Morning 7:00 AM to 9:00 AM', start: 420 },
  { label: 'Morning 10:00 AM to 12:00 PM', start: 600 },
  { label: 'Afternoon 2:00 PM to 4:00 PM', start: 840 },
  { label: 'Evening 5:00 PM to 7:00 PM', start: 1020 }
];

const BATCH_MINUTES = 120;

const MODES = [
  'Offline (Classroom)',
  'Online (Live)',
  'Hybrid (Classroom + Live)'
];

/* Daily schedule: The total duration of all activities should equal 120 minutes. */
const DAY_PLAN = [
  { key: 'concept', name: 'Concept Class', minutes: 45, note: 'Learn a new topic' },
  { key: 'break', name: 'Break', minutes: 10, note: 'Tea and some relaxation' },
  { key: 'lab', name: 'Practical Lab', minutes: 50, note: 'Learn through hands-on practice' },
  { key: 'doubt', name: 'Doubt Session', minutes: 15, note: 'Get answers to all your questions' }
];

const DOCS = [
  'Photocopy of Aadhaar Card',
  '2 Passport-size Photographs',
  'Photocopy of Last Marksheet',
  'First Installment or Registration Fee'
];

const WHY = [
  {
    icon: 'laptop',
    t: 'Practical Training',
    d: 'After every concept, students practice it in the lab instead of learning only through theory.'
  },
  {
    icon: 'help',
    t: 'Daily Doubt Session',
    d: '15 minutes at the end of every class are dedicated to clearing your doubts.'
  },
  {
    icon: 'clipboard',
    t: 'Weekly Test',
    d: 'A short test every week helps you track your own progress.'
  },
  {
    icon: 'users',
    t: 'Counsellor Support',
    d: 'Get help choosing the right course before admission and receive support afterward as well.'
  }
];

/* {coach} is automatically replaced with the coaching institute's name. */
const FAQ = [
  [
    'Can I attend a demo class before admission?',
    'Yes. You can attend a demo class to understand our teaching methods. Please confirm the date with the counsellor.'
  ],
  [
    'Can I pay the fee in installments?',
    'Yes. The fee section above provides options for full payment, 2 installments and 3 installments. Select your preferred plan to view the installment dates and amounts.'
  ],
  [
    'What if I miss a class?',
    'Please discuss this with the counsellor according to your batch schedule. We try to cover missed topics during doubt sessions or in the next batch.'
  ],
  [
    'Will I receive a certificate after completing the course?',
    'After successfully completing the course, you will receive a completion certificate from {coach}.'
  ]
];

/*
  COURSES: Each module contains:
    t = Module name
    w = Time required (weight; only the ratio matters)
    topics = Topics covered in the module

  roles = [Job role, estimated fresher-level salary]
*/

const COURSES = {
  python: {
    code: 'PFS',
    name: 'Full Stack Python Developer',
    months: 6,
    fee: 30000,
    level: 'Beginner to Job-Ready',

    forWho: 'Students after 12th, college students and working professionals looking for a career change',

    blurb: 'Start with Python and progress to Django and React. Follow a complete path to becoming a web developer. Practice and complete a project after every module.',

    project: 'A complete full-stack project (such as e-commerce or student management), which will be published on GitHub and added to your resume.',

    modules: [
      {
        t: 'Python Core',
        w: 1,
        topics: [
          'Variables, loops and functions',
          'OOP: Classes, objects and inheritance',
          'File handling and exceptions',
          'Small programs and logic building'
        ]
      },
      {
        t: 'Web Basics',
        w: 1,
        topics: [
          'HTML5 and semantic tags',
          'CSS3: Flexbox and Grid',
          'Responsive design',
          'JavaScript ES6 and DOM'
        ]
      },
      {
        t: 'Django',
        w: 1.6,
        topics: [
          'Models and Django ORM',
          'Views and templates',
          'Forms and validation',
          'Login, signup and admin panel'
        ]
      },
      {
        t: 'Databases',
        w: 0.8,
        topics: [
          'MySQL and PostgreSQL',
          'SQL joins and grouping',
          'Basic understanding of indexes',
          'Database design'
        ]
      },
      {
        t: 'React and APIs',
        w: 1,
        topics: [
          'React components and hooks',
          'Building REST APIs',
          'Connecting frontend with Django',
          'State management basics'
        ]
      },
      {
        t: 'Projects and Interviews',
        w: 1.2,
        topics: [
          '2 full-stack projects',
          'Git and GitHub',
          'Deploying websites online',
          'Resume preparation and mock interviews'
        ]
      }
    ],

    roles: [
      ['Python Developer', '₹2.4 to 4.5 LPA'],
      ['Django Developer', '₹3 to 5 LPA'],
      ['Full Stack Developer', '₹3.5 to 6 LPA'],
      ['Backend Developer', '₹3 to 5.5 LPA']
    ],

    tools: [
      'Python',
      'Django',
      'React',
      'MySQL',
      'PostgreSQL',
      'Git',
      'GitHub',
      'VS Code'
    ]
  },

  web: {
    code: 'FWD',
    name: 'Frontend Web Development',
    months: 4,
    fee: 15000,
    level: 'Complete Beginner',

    forWho: 'Students after 12th and anyone interested in design or coding',

    blurb: 'Learn how to build websites from design to live pages that look great on both mobile and desktop devices.',

    project: 'Your own portfolio website and a complete web application, both published online.',

    modules: [
      {
        t: 'HTML and CSS',
        w: 1.2,
        topics: [
          'Semantic HTML',
          'Flexbox and Grid',
          'Responsive layouts',
          'Animation basics'
        ]
      },
      {
        t: 'JavaScript',
        w: 1.2,
        topics: [
          'Variables, functions and arrays',
          'DOM and events',
          'ES6 features',
          'API calls (fetch)'
        ]
      },
      {
        t: 'React',
        w: 1.2,
        topics: [
          'Components and props',
          'State and hooks',
          'Routing',
          'Forms'
        ]
      },
      {
        t: 'Git and Deployment',
        w: 0.5,
        topics: [
          'Git commands',
          'Uploading code to GitHub',
          'Making websites live'
        ]
      },
      {
        t: 'Projects',
        w: 1,
        topics: [
          'Portfolio website',
          'A complete web application',
          'Code review and improvements'
        ]
      }
    ],

    roles: [
      ['Frontend Developer', '₹2.2 to 4 LPA'],
      ['React Developer', '₹2.8 to 5 LPA'],
      ['Web Designer', '₹1.8 to 3.5 LPA'],
      ['UI Developer', '₹2.4 to 4.2 LPA']
    ],

    tools: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Bootstrap',
      'Git',
      'Figma Basics'
    ]
  },

  data: {
    code: 'DAN',
    name: 'Data Analytics',
    months: 5,
    fee: 25000,
    level: 'Beginner to Analyst',

    forWho: 'Graduates, commerce students and working professionals',

    blurb: 'Learn how to clean, understand and visualize data using charts. These skills are useful for office reporting and data analyst roles.',

    project: 'Complete data analysis using a real dataset, including a dashboard and report that you can present during interviews.',

    modules: [
      {
        t: 'Excel and Data Cleaning',
        w: 1,
        topics: [
          'Formulas and lookups',
          'Pivot tables',
          'Data cleaning',
          'Charts'
        ]
      },
      {
        t: 'SQL',
        w: 1,
        topics: [
          'SELECT, WHERE, ORDER BY',
          'Joins',
          'Grouping and aggregates',
          'Subqueries'
        ]
      },
      {
        t: 'Python for Data',
        w: 1.2,
        topics: [
          'Python basics',
          'Pandas and NumPy',
          'Data cleaning in Python',
          'Matplotlib charts'
        ]
      },
      {
        t: 'Data Visualization',
        w: 1,
        topics: [
          'Power BI dashboards',
          'DAX basics',
          'Data storytelling'
        ]
      },
      {
        t: 'Capstone Project',
        w: 0.8,
        topics: [
          'Real dataset',
          'Analysis and insights',
          'Report and presentation'
        ]
      }
    ],

    roles: [
      ['Data Analyst', '₹3 to 5 LPA'],
      ['MIS Executive', '₹2.2 to 3.8 LPA'],
      ['Business Analyst', '₹3.5 to 6 LPA'],
      ['Reporting Analyst', '₹2.5 to 4.5 LPA']
    ],

    tools: [
      'Excel',
      'SQL',
      'Python',
      'Pandas',
      'Power BI',
      'Matplotlib'
    ]
  },

  java: {
    code: 'JVA',
    name: 'Java Programming',
    months: 4,
    fee: 18000,
    level: 'Beginner to Backend Development',

    forWho: 'B.Tech, BCA and MCA students who want to strengthen their programming skills',

    blurb: 'Learn Core Java and progress to Spring Boot. Build a strong programming foundation and take your first step into backend development.',

    project: 'A complete backend project using Spring Boot and MySQL.',

    modules: [
      {
        t: 'Java Core',
        w: 1,
        topics: [
          'Syntax and control flow',
          'Arrays and strings',
          'Methods',
          'Logic building'
        ]
      },
      {
        t: 'OOP and Collections',
        w: 1.2,
        topics: [
          'Classes and inheritance',
          'Interfaces',
          'List, Set and Map',
          'Exception handling'
        ]
      },
      {
        t: 'JDBC and MySQL',
        w: 0.8,
        topics: [
          'Database connection',
          'CRUD operations',
          'SQL basics'
        ]
      },
      {
        t: 'Spring Boot',
        w: 1.2,
        topics: [
          'REST APIs',
          'Project structure',
          'Dependency injection',
          'JPA basics'
        ]
      },
      {
        t: 'Projects',
        w: 0.8,
        topics: [
          'A backend project',
          'Testing and debugging',
          'Interview preparation'
        ]
      }
    ],

    roles: [
      ['Java Developer', '₹2.5 to 4.5 LPA'],
      ['Backend Developer', '₹3 to 5.5 LPA'],
      ['Junior Software Engineer', '₹2.4 to 4.2 LPA']
    ],

    tools: [
      'Java',
      'MySQL',
      'Spring Boot',
      'Maven',
      'Git',
      'IntelliJ IDEA'
    ]
  },

  digital: {
    code: 'DGM',
    name: 'Digital Marketing',
    months: 3,
    fee: 12000,
    level: 'Complete Beginner',

    forWho: 'Students, shop or business owners and freelancers',

    blurb: 'Learn how to reach customers online through search engines, social media and advertisements. Practice using live campaigns.',

    project: 'Run a real marketing campaign, track its results and prepare a report.',

    modules: [
      {
        t: 'SEO and Content',
        w: 1,
        topics: [
          'Keyword research',
          'On-page SEO',
          'Blog and content planning'
        ]
      },
      {
        t: 'Social Media Marketing',
        w: 1,
        topics: [
          'Instagram and Facebook',
          'YouTube basics',
          'Content calendar'
        ]
      },
      {
        t: 'Google Ads and Meta Ads',
        w: 1.2,
        topics: [
          'Campaign setup',
          'Budget and bidding',
          'Targeting',
          'Ad copy'
        ]
      },
      {
        t: 'Analytics and Email',
        w: 0.8,
        topics: [
          'Google Analytics',
          'Email campaigns',
          'Creating reports'
        ]
      },
      {
        t: 'Live Campaign',
        w: 1,
        topics: [
          'Campaign for a real business',
          'Tracking results',
          'Final presentation'
        ]
      }
    ],

    roles: [
      ['Digital Marketer', '₹2 to 3.6 LPA'],
      ['SEO Executive', '₹1.8 to 3.2 LPA'],
      ['Social Media Manager', '₹2 to 4 LPA'],
      ['Ads Executive', '₹2.2 to 4 LPA']
    ],

    tools: [
      'Google Analytics',
      'Google Ads',
      'Meta Ads',
      'Search Console',
      'Canva',
      'Mailchimp'
    ]
  },

  english: {
    code: 'SPE',
    name: 'Spoken English',
    months: 3,
    fee: 6000,
    level: 'Beginner to Confident Speaker',

    forWho: 'Students, job seekers and anyone who wants to speak English confidently without hesitation',

    blurb: 'Overcome hesitation and speak English confidently. Practice everything from daily conversations to job interviews.',

    project: 'Create a self-introduction video and participate in a mock interview with feedback.',

    modules: [
      {
        t: 'Grammar in Use',
        w: 1,
        topics: [
          'Tenses',
          'Sentence making',
          'Common mistakes'
        ]
      },
      {
        t: 'Vocabulary and Pronunciation',
        w: 1,
        topics: [
          'Learn new words daily',
          'Sounds and stress',
          'Listening practice'
        ]
      },
      {
        t: 'Daily Conversation',
        w: 1.2,
        topics: [
          'Phone calls',
          'Shopping and travel',
          'Workplace conversations'
        ]
      },
      {
        t: 'Interview and Group Discussion',
        w: 1,
        topics: [
          'Self-introduction',
          'HR questions',
          'Group discussion practice'
        ]
      }
    ],

    roles: [
      ['Customer Support', '₹1.6 to 2.8 LPA'],
      ['Front Desk Executive', '₹1.5 to 2.6 LPA'],
      ['Campus Placements', 'Helps with interviews'],
      ['College Presentations', 'Improves confidence']
    ],

    tools: [
      'Speaking',
      'Listening',
      'Writing',
      'Confidence',
      'Group Discussion'
    ]
  },

  tally: {
    code: 'TLY',
    name: 'Tally Prime with GST',
    months: 2,
    fee: 8000,
    level: 'Complete Beginner',

    forWho: 'Commerce students, shop owners and people looking for jobs in accounting',

    blurb: 'Learn to manage shop and office accounts using a computer, from basic entries to GST returns.',

    project: 'Create and manage the complete accounts of a practice company, from entries to final reports.',

    modules: [
      {
        t: 'Accounting Basics',
        w: 1,
        topics: [
          'Debit and credit',
          'Ledger',
          'Trial balance'
        ]
      },
      {
        t: 'Tally Prime',
        w: 1.2,
        topics: [
          'Creating a company',
          'Vouchers',
          'Reports'
        ]
      },
      {
        t: 'GST',
        w: 1,
        topics: [
          'GST setup',
          'Invoices',
          'GST return filing basics'
        ]
      },
      {
        t: 'Payroll and Inventory',
        w: 0.8,
        topics: [
          'Stock items',
          'Salary',
          'Bills'
        ]
      },
      {
        t: 'Practice Company',
        w: 1,
        topics: [
          'Managing complete company accounts',
          'Finding errors',
          'Final test'
        ]
      }
    ],

    roles: [
      ['Accountant', '₹1.8 to 3.2 LPA'],
      ['Billing Executive', '₹1.5 to 2.6 LPA'],
      ['GST Assistant', '₹1.8 to 3 LPA'],
      ['Accounts Executive', '₹2 to 3.4 LPA']
    ],

    tools: [
      'Tally Prime',
      'GST',
      'Excel',
      'Payroll'
    ]
  },

  basic: {
    code: 'CBO',
    name: 'Computer Basics and MS Office',
    months: 2,
    fee: 5000,
    level: 'Complete Beginner',

    forWho: 'People who have never used a computer and those preparing for office jobs',

    blurb: 'Learn computer operation, typing and essential office software from the very beginning.',

    project: 'Create your own resume, a presentation and an Excel sheet independently.',

    modules: [
      {
        t: 'Computer and Typing',
        w: 1,
        topics: [
          'Windows',
          'Files and folders',
          'Typing practice'
        ]
      },
      {
        t: 'MS Word',
        w: 1,
        topics: [
          'Letters and resumes',
          'Formatting',
          'Tables',
          'Mail merge'
        ]
      },
      {
        t: 'MS Excel',
        w: 1.2,
        topics: [
          'Formulas',
          'Charts',
          'Sorting and filters'
        ]
      },
      {
        t: 'PowerPoint and Internet',
        w: 0.8,
        topics: [
          'Creating presentations',
          'Email',
          'Filling out online forms'
        ]
      }
    ],

    roles: [
      ['Data Entry Operator', '₹1.4 to 2.4 LPA'],
      ['Office Assistant', '₹1.4 to 2.4 LPA'],
      ['Computer Operator', '₹1.5 to 2.6 LPA'],
      ['Front Desk Executive', '₹1.5 to 2.6 LPA']
    ],

    tools: [
      'Windows',
      'Word',
      'Excel',
      'PowerPoint',
      'Email',
      'Typing'
    ]
  }
};