// =====================================================================
//  EDIT THIS FILE ONLY — everything on the site is generated from here.
//  Filled from github.com/aditya-ksh and linkedin.com/in/adi-kshirsagar
// =====================================================================
const DATA = {
  username: "aditya-ksh",
  firstName: "Aditya",
  lastName: "Kshirsagar",
  profileId: "BUSINESS ANALYST",
  role: "Business Analyst │ SQL · Power BI · Tableau · Python │ MSc Business Analytics",
  bio: "Business Analyst with three years' experience delivering technology and data projects, from requirements workshops through to UAT and go-live. I turn business needs into clear requirements that technical teams can build from, and work directly with the data in SQL, Power BI, Tableau and Python.",
  badges: ["BUSINESS ANALYST", "MSC ANALYTICS · GALWAY"],
  openToWork: false, // true shows a public "OPEN TO WORK" badge (your LinkedIn setting is recruiters only)
  resume: "Aditya_Kshirsagar_CV.pdf", // set to "" to hide the Resume button

  chips: ["Requirements Gathering", "Process Mapping", "UAT", "SQL", "Power BI", "Tableau", "Python", "Excel", "Jira", "Confluence", "Agile / Scrum"],

  heroStats: [
    { value: 3, suffix: "+", label: "Years Experience" },
    { value: 1, suffix: "M+", label: "Rows Analysed" },
    { value: 30, suffix: "%", label: "Fewer Repeat Queries" },
  ],

  terminal: {
    file: "aditya.json",
    lines: [
      ["name", '"Aditya Kshirsagar"'],
      ["role", '"Business Analyst"'],
      ["education", '"MSc Business Analytics, University of Galway"'],
      ["tools", '["SQL", "Power BI", "Tableau", "Python"]'],
      ["location", '"Ireland"'],
    ],
  },

  kpis: [
    { icon: "⚡", value: 3, suffix: "+", label: "Years Experience", note: "Atos Syntel · Eviden · Codeest" },
    { icon: "📉", value: 30, prefix: "~", suffix: "%", label: "Fewer Repeat Queries", note: "From training guides at Codeest" },
    { icon: "🗄️", value: 1067371, label: "Raw Rows Processed", note: "Customer retention project" },
    { icon: "👥", value: 8, label: "Team Members Led", note: "Shift Manager, Subway" },
  ],

  charts: {
    impact: {
      title: "Analyst & Consulting Experience", sub: "Months in each full-time role",
      labels: ["Atos Syntel", "Eviden", "Codeest"], values: [25, 7, 9],
    },
    radar: {
      title: "Toolkit Breadth", sub: "Number of skills and tools in each area",
      labels: ["Business analysis", "Data & reporting", "Delivery", "Programming & stats", "Systems"],
      values: [9, 7, 7, 6, 3],
    },
    donut: {
      title: "Who Brings in the Revenue", sub: "Customer retention project · share of 12-month revenue",
      labels: ["Top 20% of customers", "Everyone else"], values: [74, 26],
    },
    line: {
      title: "Monthly Net Revenue (£K)", sub: "Customer retention project · Dec 2009 – Nov 2011",
      labels: ["Dec 09", "Jan 10", "Feb 10", "Mar 10", "Apr 10", "May 10", "Jun 10", "Jul 10", "Aug 10", "Sep 10", "Oct 10", "Nov 10",
               "Dec 10", "Jan 11", "Feb 11", "Mar 11", "Apr 11", "May 11", "Jun 11", "Jul 11", "Aug 11", "Sep 11", "Oct 11", "Nov 11"],
      values: [778, 605, 525, 752, 636, 606, 670, 616, 662, 842, 1069, 1395,
               758, 579, 499, 679, 482, 731, 724, 677, 701, 1011, 1062, 1427],
    },
  },

  // [skill, area, where you used it]
  skillsLeft: {
    title: "BUSINESS ANALYSIS & DELIVERY",
    rows: [
      ["Requirements gathering", "Analysis", "Atos Syntel, Codeest"],
      ["BRS, URS, user stories", "Documentation", "Atos Syntel"],
      ["AS-IS / TO-BE process mapping", "Analysis", "Atos Syntel"],
      ["UAT and go-live support", "Delivery", "Atos Syntel"],
      ["Backlog grooming, sprint planning", "Agile / Scrum", "Eviden"],
      ["Jira, Confluence", "Tools", "Eviden"],
      ["CRM and ERP", "Systems", "Atos Syntel, Eviden"],
    ],
  },
  skillsRight: {
    title: "DATA & TECHNICAL",
    rows: [
      ["SQL, SQL Server", "Data", "Codeest, retention project"],
      ["Power BI", "Reporting", "Codeest, retention project"],
      ["Tableau", "Reporting", "Atos Syntel"],
      ["Python (pandas, scikit-learn, PySpark)", "Programming", "MSc, projects"],
      ["R", "Statistics", "Marketing campaign project"],
      ["IBM SPSS Statistics", "Statistics", "MSc"],
      ["Angular, IBM API Connect", "Development", "Atos Syntel"],
    ],
  },

  // Career / education timeline (decimal years: 2024.5 = mid-2024)
  timelineStart: 2016,
  timelineEnd: 2027,
  timeline: [
    { title: "BE Information Technology", org: "Pune University", detail: "Jun 2016 – Dec 2020", from: 2016.42, to: 2020.99, color: "#7c3aed" },
    { title: "Associate Consultant", org: "Atos Syntel", detail: "Mar 2021 – Mar 2023", from: 2021.17, to: 2023.25, color: "#0e7490" },
    { title: "Associate Consultant", org: "Eviden", detail: "Apr – Oct 2023", from: 2023.25, to: 2023.83, color: "#0e7490" },
    { title: "Data Analyst", org: "Codeest", detail: "Nov 2023 – Jul 2024", from: 2023.83, to: 2024.58, color: "#0e7490" },
    { title: "MSc Business Analytics", org: "University of Galway", detail: "Sep 2024 – Sep 2025", from: 2024.67, to: 2025.75, color: "#7c3aed" },
    { title: "Shift Manager", org: "Subway", detail: "Jan 2025 – Dec 2026", from: 2025, to: 2026.96, color: "#c2410c" },
    { title: "Retail Support & Operations", org: "Harvey Norman", detail: "Dec 2026 → present", from: 2026.92, to: 2027, color: "#c2410c" },
  ],

  experience: [
    {
      role: "Retail Support & Operations", tags: ["Part-time", "Supplier Reconciliation", "Technical Support"],
      org: "Harvey Norman Ireland", place: "Ireland",
      from: "Dec 2026", to: "Present",
      impact: ["► Manage technical support and daily operations", "► Reconcile suppliers and follow up discrepancies", "► Resolve customer and technical issues"],
    },
    {
      role: "Shift Manager", tags: ["Part-time", "Team Leadership", "HACCP"],
      org: "Subway", place: "Ireland",
      from: "Jan 2025", to: "Dec 2026",
      impact: ["► Managed and mentored a team of 8", "✓ Contributed to audit scores of 91% and above"],
    },
    {
      role: "Data Analyst", tags: ["Power BI", "SQL", "SQL Server"],
      org: "Codeest Software Factory", place: "Pune, India",
      from: "Nov 2023", to: "Jul 2024",
      impact: ["↓ ~30% repeat user queries through training guides", "► Defined and delivered Power BI KPI dashboards", "► SQL queries and stored procedures to validate data", "► Turned client requirements into clear specifications"],
    },
    {
      role: "Associate Consultant", tags: ["Jira", "Confluence", "CRM", "PMO"],
      org: "Eviden (Atos Group)", place: "Pune, India",
      from: "Apr 2023", to: "Oct 2023",
      impact: ["► Central contact for CRM and project tooling", "► Sprint scope and backlog with the product owner", "► KPI summaries for Finance, IT and Operations"],
    },
    {
      role: "Associate Consultant", tags: ["Requirements", "UAT", "Tableau", "Angular"],
      org: "Atos Syntel", place: "Pune, India",
      from: "Mar 2021", to: "Mar 2023",
      impact: ["► Led requirements workshops and interviews", "✓ Customer web portal validated through UAT", "► Supported CRM and ERP go-lives", "► Built Tableau dashboards and Angular components"],
    },
  ],

  projects: [
    {
      icon: "🥬", category: "BUSINESS ANALYSIS · POWER BI", title: "Fresh Grocery Stockouts & Demand Forecast", tags: ["SQL", "Python", "Power BI", "Process Mapping"],
      backTitle: "How much do empty shelves cost?",
      desc: "Estimated lost demand from 7.9M rows, forecast the next week, and turned it into process maps, requirements and a pilot plan.",
      metrics: [["20–25%", "DEMAND LOST (EST.)"], ["12", "PRODUCTS = HALF"]],
      page: "projects/fresh-stockouts.html",
      link: "https://github.com/aditya-ksh/fresh-stockout-analysis",
    },
    {
      icon: "👥", category: "SQL · POWER BI", title: "Customer Retention & Revenue at Risk", tags: ["SQL", "Python", "Power BI", "Excel"],
      backTitle: "Which valuable customers are about to leave?",
      desc: "Cleaned 1M+ retail transactions, grouped customers in SQL and backtested the rates to size the revenue at risk.",
      metrics: [["£1.44M", "AT RISK"], ["18%", "OF REVENUE"]],
      page: "projects/customer-retention.html", // shown instead of the code link; the page links to the code
      link: "https://github.com/aditya-ksh/customer-retention-analysis",
    },
    {
      icon: "📞", category: "MSC FINAL PROJECT · TELECOM", title: "Predicting Telecom Customer Churn", tags: ["Python", "SQL Server", "Clustering"],
      backTitle: "Who leaves a telecom provider, and why?",
      desc: "Group project. Churned customers stayed a median of 10 months, and most were on month-to-month contracts.",
      metrics: [["7,043", "CUSTOMERS"], ["88.6%", "MONTHLY PLANS"]],
      link: "",
    },
    {
      icon: "🚲", category: "PYTHON · ML", title: "Pedal Dublin: Bike Network Analytics", tags: ["Python", "Folium", "scikit-learn"],
      backTitle: "Where does Dublin need more bikes?",
      desc: "Group project. Clustered bike locations by demand, mapped them, compared six classifiers and suggested where to rebalance.",
      metrics: [["27K+", "RECORDS"], ["4", "CLUSTERS"]],
      link: "",
    },
    {
      icon: "📊", category: "R · QUARTO", title: "Marketing Campaign Analysis", tags: ["R", "Quarto", "Text Mining"],
      backTitle: "Making sense of noisy campaign data",
      desc: "Cleaning, exploratory analysis, text mining and geographical analysis, then Random Forest and Logistic Regression models.",
      metrics: [["2", "MODELS"]],
      link: "",
    },
    {
      icon: "🧠", category: "STATISTICS · SPSS", title: "Stress & Life Satisfaction Study", tags: ["SPSS", "Regression", "ANOVA"],
      backTitle: "What relates to stress and life satisfaction?",
      desc: "Regression, t-test, ANOVA and correlation on survey data. More optimistic people tended to be more satisfied with life.",
      metrics: [["439", "RESPONSES"], ["r = .48", "OPTIMISM"]],
      link: "https://github.com/aditya-ksh/spss-analysis",
    },
    {
      icon: "🐍", category: "PYTHON · PYSPARK", title: "Python & Spark Coursework", tags: ["pandas", "PySpark", "scikit-learn"],
      backTitle: "MSc notebooks: basics to machine learning",
      desc: "Practice, class exercises and course examples, including house price regression in Spark MLlib. Credits are in the repo.",
      metrics: [["17", "NOTEBOOKS"]],
      link: "https://github.com/aditya-ksh/Python-assignments",
    },
    {
      icon: "🚗", category: "CLIENT WORK · ATOS SYNTEL", title: "Stellantis Connected Vehicles", tags: ["Connected Cars", "Integration"],
      backTitle: "Connected Vehicle Software Solutions",
      desc: "Worked on the programme that designs, builds, integrates and runs services for PSA connected cars.",
      metrics: [["2021–23", "DURATION"]],
      link: "",
    },
    {
      icon: "✍️", category: "FINAL YEAR · BE IT", title: "C.O.R.T.E.S", tags: ["Python", "Flask", "SQLAlchemy"],
      backTitle: "Handwriting to text and speech",
      desc: "Web app that detects handwritten text in an image and converts it into digital text and speech.",
      metrics: [["2019–20", "BUILT"]],
      link: "",
    },
    {
      icon: "🎬", category: "WEB · PHP", title: "Movie Ticket Booking System", tags: ["PHP", "MySQL", "JavaScript"],
      backTitle: "Online movie ticket booking",
      desc: "Website with posters and trailers where users create an account, choose seats and get an e-ticket.",
      metrics: [["2019", "BUILT"]],
      link: "",
    },
    {
      icon: "🧳", category: "WEB · JSP", title: "Plan De Voyage", tags: ["JSP", "MySQL", "JavaScript"],
      backTitle: "Trip planner website",
      desc: "Lets users plan a holiday around their choice of hotel, landmarks and travel time.",
      metrics: [["2018–19", "BUILT"]],
      link: "",
    },
  ],

  // [name, issuer, date]
  credentials: [
    ["McKinsey.org Forward Program", "McKinsey & Company", "Jul 2025"],
    ["Student Employability Award", "University of Galway", "2024–25"],
    ["President's Alive Award (volunteering)", "University of Galway", "2025"],
    ["SFI Volunteer Award", "SFI", "2025"],
    ["AI Fluency: Framework and Foundations", "Anthropic Academy", ""],
    ["Introduction to Claude Cowork", "Anthropic Academy", ""],
    ["Learning HubSpot CRM", "LinkedIn Learning", "Oct 2026"],
    ["Customer Journey Mapping with Generative AI", "LinkedIn Learning", "Sep 2026"],
    ["Generative AI for Sales and Services Professionals", "LinkedIn Learning", "Feb 2026"],
    ["Using AI for Customer Service Managers", "LinkedIn Learning", "Feb 2026"],
    ["Customer Service Foundations", "LinkedIn Learning", "Feb 2026"],
    ["Event Officer, Hindu Society", "University of Galway", "2024–25"],
  ],

  // Short summaries of real LinkedIn recommendations, not direct quotes. Leave [] to hide this section.
  references: [
    { name: "Yeshwant Prabhu", title: "Consultant, Atos · Managed Aditya", summary: "Describes Aditya as keen to learn and sincere about the work, and credits him with quality delivery on his projects." },
    { name: "Ketan Damakale", title: "Senior Data Analyst, Allied Irish Bank · Mentor", summary: "Highlights ownership, attention to detail and a positive attitude under pressure." },
    { name: "Shubham Naik", title: "MERN Stack Developer, Atos Syntel · Teammate", summary: "Worked with Aditya on a new product initiative and found him dependable, collaborative and proactive." },
    { name: "Manali Jagtap", title: "Senior Software Engineer · Teammate", summary: "Praises clear communication and coordination across teams, along with solid Angular and SQL skills." },
    { name: "Mihir Yeole", title: "Assistant Manager R&D, Sure Health Labs · Classmate", summary: "Credits Aditya with leading the backend of their handwriting recognition project and solving difficult bugs under tight deadlines." },
  ],
  referencesUrl: "https://www.linkedin.com/in/adi-kshirsagar/details/recommendations/",

  contact: {
    email: "kshirsagar.adi05@gmail.com",
    phone: "",              // leave "" to hide
    location: "Ireland",
    linkedin: "linkedin.com/in/adi-kshirsagar",
    github: "github.com/aditya-ksh",
  },
};
