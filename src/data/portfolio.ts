import type { Portfolio } from '../lib/types';

/**
 * All portfolio content lives here. Edit this file to change the site —
 * there is no backend or database.
 */
export const portfolio: Portfolio = {
  profile: {
    name: 'Dharmesh Yadav',
    title: 'Full Stack Developer | Node.js | Express.js | React.js | Next.js | TypeScript',
    tagline:
      'Full Stack Developer with 4+ years of experience building production web applications, from database and API design to responsive UI.',
    location: 'Mumbai, Maharashtra',
    email: 'dharmeshyadav3434@gmail.com',
    phone: '+91 97022 56522',
    github: 'https://github.com/DharmeshShiva33',
    linkedin: 'https://linkedin.com/in/dharmesh-s-yadav-44010b1a5',
    portfolio: 'dharmesh-yadav.vercel.app',
    cv: '/Dharmesh-Yadav-CV.pdf',
    stats: [
      { value: '4+', label: 'Years Experience' },
      { value: '20,000+', label: 'Users Served' },
      { value: '20%', label: 'Faster API Response' },
    ],
    about: [
      'Full Stack Developer with 4+ years of experience building production web applications, with hands-on backend experience designing RESTful APIs in Node.js and Express.js backed by SQL and MongoDB. Built secure authentication (JWT, bcrypt) and role-based access control for a student platform serving 20,000+ users, and improved average API response time by 20%. Strong frontend foundation in React.js, Next.js and TypeScript (SSR, Redux Toolkit, React Query), which allows me to own features end to end.',
    ],
  },

  skillGroups: [
    {
      name: 'Backend',
      skills: [
        'Node.js',
        'Express.js',
        'RESTful API Design',
        'JWT Authentication',
        'bcrypt',
        'Role-Based Access Control (RBAC)',
        'Middleware',
        'Request Validation',
        'Centralized Error Handling',
      ],
    },
    { name: 'Databases', skills: ['SQL', 'MongoDB', 'Database Schema Design'] },
    {
      name: 'Frontend',
      skills: [
        'React.js',
        'Next.js',
        'TypeScript',
        'JavaScript (ES6+)',
        'Redux Toolkit',
        'React Query',
        'Context API',
        'Formik',
        'Yup',
      ],
    },
    {
      name: 'Styling & UI',
      skills: [
        'Tailwind CSS',
        'Material UI',
        'Bootstrap',
        'SASS/SCSS',
        'HTML5',
        'CSS3',
        'Responsive Design',
        'Figma',
      ],
    },
    {
      name: 'Performance',
      skills: [
        'Server-Side Rendering (SSR)',
        'Lazy Loading',
        'Code Splitting',
        'Memoization',
        'API Response Optimization',
        'SEO',
      ],
    },
    {
      name: 'Tools & Deployment',
      skills: [
        'Git',
        'GitHub',
        'Bitbucket',
        'Postman',
        'CI/CD Pipelines',
        'Azure DevOps',
        'Firebase',
        'Vercel',
        'Netlify',
      ],
    },
  ],

  experience: [
    {
      role: 'Senior Software Developer',
      company: 'Boston Institute of Analytics',
      location: 'Mumbai',
      period: '03/2025 – Present',
      bullets: [
        'Engineer RESTful APIs with Node.js and Express.js for a Student Management Portal serving 20,000+ users, reducing average API response latency by 20%.',
        'Implement JWT-based authentication with bcrypt password hashing and role-based access control (RBAC) for 3 user types, enforced through Express middleware on the API and protected routes on the frontend.',
        'Build the portal frontend in Next.js, React.js and TypeScript using Server-Side Rendering (SSR) to improve load performance and SEO.',
        'Develop production UI features such as pagination, file uploads, skeleton loaders and rich text / code editors (Tiptap, Monaco), with Formik/Yup validation and Axios-based API integration.',
        'Improve frontend performance with Redux Toolkit, lazy loading, code splitting and reusable components, improving workflow efficiency by 30%.',
      ],
    },
    {
      role: 'Software Developer',
      company: 'Idealake Information Technologies Pvt. Ltd',
      location: 'Mumbai',
      period: '09/2024 – 03/2025',
      bullets: [
        'Built 30+ pages from scratch for Tamarind Astra using React.js, including complete authentication flows (sign-in, sign-up, forgot/reset password) integrated with REST APIs.',
        'Managed large, form-heavy workflows across 30+ pages using Formik and Yup, covering validation, error states and clean API data submission, with zero reported data submission issues after launch.',
        'Created a custom Material UI theme and reusable component library from the ground up, enforcing a consistent design system across the application.',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'Ebrandz LLP',
      location: 'Mumbai',
      period: '04/2022 – 08/2024',
      bullets: [
        'Developed component-based applications for CRM and e-commerce projects in React.js and TypeScript, integrating REST APIs and third-party services.',
        'Built reusable UI components and shared modules, reducing UI bugs by 35% and improving development consistency across projects.',
        'Improved page load performance for 1,000+ users through lazy loading, route-level code splitting, CDN-based image optimization and asset compression.',
      ],
    },
  ],

  // Images go in /public (e.g. public/BIA-Student-Portal.png). A missing image
  // automatically shows a gradient placeholder with the project title.
  // Use live: null / github: null (or '#') to hide a button.
  projects: [
    {
      id: 1,
      slug: 'student-management-portal',
      order: 1,
      title: 'Student Management Portal',
      description:
        'Learning platform where students access lectures, courses, quizzes, aptitude tests and support, with multiple role-based panels.',
      context: 'Boston Institute of Analytics',
      image: '/BIA-Student-Portal.png',
      tech: ['React', 'Axios', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind'],
      live: 'https://campusconnect.bostoninstituteofanalytics.org/',
      github: null,
      featured: true,
      details: {
        overview:
          'The Student Management Portal is an internal learning platform designed to help students access course content and track their learning journey. Students can view lectures, attend special sessions, and explore the academic section to see all topics covered in their course. The platform also includes a Learning Management System (LMS) where students can study theory concepts and solve quizzes related to specific topics and subtopics. In addition, students can take aptitude tests, raise doubts through the support section, and track their overall learning progress.',
        role: 'Frontend Developer',
        features: [
          'Set up the entire project and theme configuration from scratch.',
          'Designed the UI independently based on the application data and functionality requirements.',
          'Used Axios to integrate and fetch data from REST APIs.',
          'Structured the application with a scalable architecture and created reusable components for better maintainability.',
          'Implemented multiple role-based panels such as Student, Super Admin, Admin, and Academic Admin with different access levels.',
          'Built a customized TipTap editor and integrated the Monaco Code Editor so students can write and practice code directly in the platform.',
          'Ensured the application is fully responsive and works smoothly across Desktop, Laptop, and Mobile devices.',
        ],
        infrastructure: null,
        challenges: 'Handled large forms and optimized dashboard performance.',
        outcome: 'Improved productivity and reduced manual work.',
      },
    },
    {
      id: 2,
      slug: 'hr-agent',
      order: 2,
      title: 'HR Agent - AI Assisted Recruitment Platform',
      description:
        'An internal recruitment platform that helps automate candidate engagement and simplifies the hiring process using AI-driven workflows.',
      context: null,
      image: '/hr-agent.png',
      tech: ['Next.js', 'Redux Toolkit', 'TypeScript', 'Tailwind', 'HTML', 'CSS', 'REST APIs'],
      live: null,
      github: null,
      featured: false,
      details: {
        overview:
          'HR Agent is an internal recruitment platform designed to automate parts of the hiring process. Recruiters can upload candidate resumes through the company portal, and the system uses AI-driven workflows to automatically initiate candidate calls and check their interest. Based on the AI interaction results, interested candidates can then be shortlisted and scheduled for further recruitment calls. The goal of the platform is to make the hiring process faster and more efficient.',
        role: 'Frontend Developer responsible for building the user interface and integrating APIs for the recruitment workflow.',
        features: [
          'Designed and developed the complete UI for the platform and planned the overall interface structure.',
          'Built responsive interfaces so the platform works smoothly across different screen sizes.',
          'Used Redux Toolkit to manage application state and keep data handling organized and predictable.',
          'Integrated multiple APIs to fetch and update recruitment data within the application.',
          'Created reusable components to keep the codebase clean and easier to maintain.',
        ],
        infrastructure: null,
        challenges:
          'One of the main challenges was designing the UI structure without predefined design references while ensuring it worked smoothly with the AI-based backend workflows. Managing multiple API responses and keeping the application state organized also required careful planning with Redux.',
        outcome:
          'The platform successfully delivered a structured recruitment dashboard that helps automate candidate engagement and makes the hiring workflow more efficient.',
      },
    },
    {
      id: 8,
      slug: 'unisellerg',
      order: 3,
      title: 'UniSellerG',
      description: 'E-commerce seller management dashboard',
      context: null,
      image: '/Unisellergy1.png',
      tech: ['Angular 18', 'Angular Material', 'TypeScript', 'JavaScript', 'Flexbox', 'SCSS', 'HTML'],
      live: 'https://app.unisellergy.in/dashboard',
      github: null,
      featured: false,
      details: {
        overview:
          'This platform is an e-commerce management system designed for online sellers. It allows sellers to manage their orders, inventory, payments, and shipping from a centralized dashboard. The platform also supports multi-channel integration with marketplaces like Amazon and Flipkart. This helps sellers automate operations, reduce manual work, and efficiently manage their business.',
        role: 'Frontend Developer',
        features: [
          'Developed UI components using Angular 18 and Angular Material with a custom SCSS theme.',
          'Implemented Reactive Forms with proper form validation and error handling.',
          'Integrated multiple REST APIs to fetch and display dynamic data on different pages.',
          'Structured the application using modular architecture and implemented Lazy Loading for performance optimization.',
          'Built responsive layouts for Desktop, Tablet, and Mobile devices (optimized for 380px screens).',
          'Created reusable UI components to maintain consistency across the application.',
        ],
        infrastructure: null,
        challenges:
          'Handling dynamic API data and ensuring proper form validation across multiple modules while maintaining a responsive UI for different screen sizes.',
        outcome:
          'Successfully delivered a responsive seller dashboard with improved performance using lazy loading and modular architecture, making the platform easier to use for managing orders, inventory, and operations.',
      },
    },
    {
      id: 7,
      slug: 'rocketskip',
      order: 4,
      title: 'ROCKETSKIP',
      description: 'AI-powered skip tracing platform for real estate investors',
      context: null,
      image: '/RocketSkip.png',
      tech: ['Angular 16', 'Angular Material 16', 'TypeScript', 'JavaScript', 'SCSS', 'HTML'],
      live: 'https://app.rocketskip.ai/',
      github: null,
      featured: false,
      details: {
        overview:
          'RocketSkip is an AI-powered skip tracing platform used by real estate investors to find property owner contact information. Users can upload a list of properties, and the system uses AI and data validation techniques to match accurate phone numbers and email addresses. It also provides lead scoring, email verification, and phone validation to help users identify high-quality leads and improve marketing results.',
        role: 'Frontend Developer',
        features: [
          'Set up the frontend project architecture from scratch using Angular 16.',
          'Developed UI components using Angular Material and customized them with SCSS to match the product design.',
          'Implemented Reactive Forms with proper validation and error handling.',
          'Integrated REST APIs to fetch and display dynamic data across different modules.',
          'Built multiple application modules and implemented Lazy Loading to improve performance and scalability.',
          'Developed responsive layouts for Desktop, Tablet, and Mobile devices (optimized for 380px screens).',
          'Created reusable UI components to maintain consistency across the application.',
        ],
        infrastructure: null,
        challenges:
          'Customizing Angular Material components to match the product UI design while maintaining responsiveness across different screen sizes.',
        outcome:
          'Delivered a scalable and responsive frontend application with modular architecture and lazy loading, improving overall performance and user experience.',
      },
    },
    {
      id: 5,
      slug: 'lead-detector',
      order: 5,
      title: 'Lead Detector',
      description:
        'Lead Detector helps turn anonymous website visitors into real leads by tracking their activity and enriching their data.',
      context: null,
      image: '/QualiFi.png',
      tech: [
        'Angular 16',
        'Angular Material',
        'TypeScript',
        'JavaScript',
        'SCSS',
        'HTML',
        'Flexbox',
        'CSS',
      ],
      live: 'https://app.getqualifi.ai/',
      github: null,
      featured: false,
      details: {
        overview:
          'Lead Detector is a platform that helps identify website visitors even if they don’t fill out any forms. It tracks anonymous users and, using third-party data and skip tracing, converts them into actual leads by gathering useful details like phone numbers, addresses, and company information.',
        role: 'Frontend Developer',
        features: [
          'Developed UI components using Angular 16 and Angular Material with a custom SCSS theme.',
          'Integrated multiple REST APIs to fetch and display dynamic data on different pages.',
          'Structured the application using modular architecture and implemented Lazy Loading for performance optimization.',
          'Built responsive layouts for Desktop, Tablet, and Mobile devices (optimized for 380px screens).',
          'Created reusable UI components to maintain consistency across the application.',
        ],
        infrastructure: null,
        challenges: 'Make the application responsive and handle dynamic API data effectively.',
        outcome:
          'Improved UI consistency and performance across devices, resulting in a better user experience and more effective lead conversion.',
      },
    },
    {
      id: 6,
      slug: 'minute-pages',
      order: 6,
      title: 'Minute Pages',
      description:
        'A white-label platform to create, manage, and convert WordPress-based websites and leads efficiently.',
      context: null,
      image: '/RocketSites.png',
      tech: [
        'Angular 16',
        'CodeIgniter',
        'TypeScript',
        'JavaScript',
        'SCSS',
        'HTML',
        'Bootstrap',
        'Flexbox',
        'CSS',
      ],
      live: 'https://app.rocketsites.ai/',
      github: null,
      featured: false,
      details: {
        overview:
          'I worked on a white-label application that allows users to clone a predefined WordPress theme into a new website within minutes using their own domain. The platform lets users easily manage pages, leads, posts, payments (including refunds), subscription plans, and Google Analytics from a single dashboard. I was involved in building the frontend using Angular and integrating it with a CodeIgniter backend, along with shell scripts and WordPress automation. I also worked on maintaining WordPress security and implementing skip tracing to convert leads into complete customer data.',
        role: 'Frontend Developer',
        features: [
          'Designed UI for multiple module pages and made it responsive.',
          'Fixed around 90% of the UI issues and made the application responsive across all devices.',
          'Structured the application using modular architecture and implemented Lazy Loading for performance optimization.',
          'Created reusable UI components to maintain consistency across the application.',
        ],
        infrastructure: null,
        challenges: 'Maintaining consistency across devices.',
        outcome: 'Improved UI consistency and performance across devices.',
      },
    },
    {
      id: 4,
      slug: 'seasonindia',
      order: 7,
      title: "SeasonIndia - Premium Women's Fashion E-commerce",
      description:
        "An e-commerce platform for premium women's fashion that showcases designer collections with rich visuals and a smooth shopping experience.",
      context: null,
      image: '/seasons_india.png',
      tech: [
        'Angular 16',
        'Angular Material',
        'TypeScript',
        'JavaScript',
        'SCSS',
        'HTML',
        'Flexbox',
      ],
      live: 'https://www.seasonsindia.com/',
      github: null,
      featured: false,
      details: {
        overview:
          "SeasonIndia is a premium women's fashion e-commerce website focused on providing a visually rich shopping experience. The platform showcases multiple clothing categories with high-quality images and a smooth browsing experience. As a Frontend Developer, I worked on improving the UI, fixing responsiveness issues, optimizing performance, and building new pages and modules for both the user side and the admin panel.",
        role: 'Frontend Developer – worked on UI improvements, feature development, bug fixing, performance optimization, and admin panel modules.',
        features: [
          'Designed and developed a new landing page to improve the overall UI and user experience.',
          'Fixed multiple UI and responsiveness issues across the website.',
          'Integrated product videos using Firework to enhance product presentation.',
          'Resolved UI and functional issues on the Shop page.',
          'Developed several new pages such as Track Order, Contact, Blog, Media Coverage, and Shipping & Returns.',
          'Built admin-side modules including Order Detail Management, Track Order Module, Product Detail Management, and Admin Login with authentication.',
        ],
        infrastructure:
          'CDN-based image delivery · Image performance optimization · Production deployment support',
        challenges:
          'One of the main challenges was handling high-resolution product images (around 10–15MB each), which affected page load performance. To solve this, I implemented a CDN-based solution for image delivery so that images could load faster without reducing their quality. I also worked on fixing several complex responsiveness issues across different devices.',
        outcome:
          'The improvements resulted in better page loading performance, a more consistent UI across devices, and the successful delivery of several important user-facing pages and admin modules.',
      },
    },
    {
      id: 3,
      slug: 'tamarind-astra',
      order: 8,
      title: 'Tamarind Astra',
      description:
        'A travel and hotel booking platform where users can explore hotels, check room availability, read reviews, and make reservations easily.',
      context: 'Idealake Information Technologies',
      image: '/not-live.png',
      tech: ['Angular 18', 'PrimeNG', 'TypeScript', 'SCSS', 'JavaScript', 'HTML'],
      live: null,
      github: null,
      featured: false,
      details: {
        overview:
          'Tamarind Astra is a travel and hotel booking platform that helps users easily find and book hotels for their trip. Users can search for a hotel, check the availability of rooms, view the star rating and customer reviews, and book a room directly through the platform. The system also allows users to manage their bookings, check schedules, and cancel reservations if needed. The goal of the platform is to make hotel discovery and booking simple, fast, and convenient.',
        role: 'Software Developer',
        features: [
          'Configured and applied the PrimeNG 18 theme across the application for a consistent UI.',
          'Built multiple pages and forms using Angular Reactive Forms with proper validation.',
          'Created a centralized JSON configuration file to manage form structures across 40+ modules, making the forms easier to maintain and reuse.',
          'Fixed and resolved various frontend UI and functionality bugs across different modules.',
          'Made the application responsive so it works smoothly on Desktop, Tablet, and Mobile devices.',
        ],
        infrastructure: null,
        challenges:
          'Since the project had more than 40 modules with multiple forms, maintaining consistency and managing form structures across all modules was challenging.',
        outcome:
          'By creating a centralized JSON-based form structure and fixing UI issues, the application became easier to maintain and provided a more consistent user experience across all devices.',
      },
    },
    {
      id: 9,
      slug: 'secure-auth-api',
      order: 9,
      title: 'Secure Authentication & Authorization API',
      description:
        'REST API with JWT access and refresh tokens, refresh token rotation, role-based authorization and rate limiting.',
      context: null,
      image: null,
      tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
      live: null,
      github: 'https://github.com/DharmeshShiva33',
      featured: false,
      details: {
        features: [
          'Built a REST API with short-lived JWT access tokens and long-lived refresh tokens, including refresh token rotation and token revocation on logout.',
          'Implemented bcrypt password hashing, role-based authorization middleware, request validation and centralized error-handling middleware.',
          'Added rate limiting on auth routes, versioned endpoints (/api/v1) and consistent HTTP status codes and error responses.',
        ],
      },
    },
  ],

  education: [
    {
      degree: 'B.Sc. Information Technology',
      institution: 'Niranjana College of Commerce',
      period: '05/2019',
    },
    {
      degree: 'HSC',
      institution: 'Sanskardham Junior College of Science',
      period: '04/2016',
    },
    { degree: 'SSC', institution: 'Saroja Devi School', period: '03/2014' },
  ],
};
