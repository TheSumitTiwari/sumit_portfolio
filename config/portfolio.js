/**
 * ============================================================
 *  PORTFOLIO CONFIG — the single place to update site content
 * ============================================================
 *
 * Edit the values below and every page picks them up.
 *
 * Tips
 *  - Lists are shown in the order written here (put newest first).
 *  - Item numbers ("01", "02", …) are generated automatically.
 *  - `icon` fields are names from lib/icons.js. To use a new icon,
 *    import it there and add it to the map.
 *  - Images go in /public; reference them as "/assets/...".
 *  - Leave a link as "" to hide it.
 */

const portfolio = {
  // ---------------------------------------------------------------
  // Basic profile
  // ---------------------------------------------------------------
  profile: {
    name: "Sumit Tiwari",
    shortName: "Sumit", // used for the logo
    role: "Software Developer",
    tagline:
      "I specialize in creating seamless digital experiences and have strong expertise in a wide range of programming languages and technologies.",
    email: "thesumit98@gmail.com",
    location: "Hyderabad, Telangana",
    nationality: "Indian",
    languages: "English, Hindi",
    photo: "/assets/3d_Profile.png",
    // Path or URL of your CV. Put the file in /public (e.g. "/Sumit_Tiwari_CV.pdf").
    // Leave "" to keep the button without a link.
    cv: "",
    // First month of full-time work (YYYY-MM). Used to compute
    // "Years of Experience" automatically, so it never goes stale.
    careerStart: "2022-06",
  },

  // ---------------------------------------------------------------
  // <head> metadata (browser tab title, search engines)
  // ---------------------------------------------------------------
  seo: {
    title: "Sumit Tiwari",
    description:
      "Portfolio of Sumit Tiwari, a software developer — projects, experience, skills and certifications.",
  },

  // ---------------------------------------------------------------
  // Navigation
  // hideOnDesktop: the desktop header already has a "Contact Me" button
  // ---------------------------------------------------------------
  navigation: [
    { name: "home", path: "/" },
    { name: "resume", path: "/resume" },
    { name: "certificates", path: "/certificates" },
    { name: "projects", path: "/projects" },
    { name: "contact", path: "/contact", hideOnDesktop: true },
  ],

  // ---------------------------------------------------------------
  // Social links (home page icons)
  // ---------------------------------------------------------------
  socials: [
    { icon: "github", label: "GitHub", url: "https://github.com/TheSumitTiwari" },
    {
      icon: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/thesumittiwari",
    },
    { icon: "gmail", label: "Email", url: "mailto:thesumit98@gmail.com" },
    {
      icon: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/thesumittiwari_",
    },
  ],

  // ---------------------------------------------------------------
  // Home page counters
  // Use `value` for a fixed number, or `auto` to compute it:
  //   auto: "experienceYears"   -> whole years since profile.careerStart
  //   auto: "certificatesCount" -> number of entries in `certificates`
  // ---------------------------------------------------------------
  stats: [
    { auto: "experienceYears", suffix: "+", label: "Years of Experience" },
    { value: 10, suffix: "+", label: "Awards Won" },
    { auto: "certificatesCount", suffix: "", label: "Certifications Acquired" },
    { value: 8, suffix: "+", label: "Technologies Mastered" },
  ],

  // ---------------------------------------------------------------
  // Resume page
  // ---------------------------------------------------------------
  about: {
    title: "About Me",
    description:
      "I am a passionate software engineer dedicated to creating innovative solutions that make a difference. With a strong foundation in full stack development and a love for problem-solving, I thrive in dynamic environments where I can continually learn and grow. My experience spans various technologies and frameworks, allowing me to adapt quickly to new challenges and effectively contribute to team goals. I believe in the power of collaboration and am always eager to share knowledge and learn from others. In my free time, I enjoy exploring new tech trends, participating in coding challenges, and working on personal projects that fuel my creativity.",
    // Name, Experience, Nationality and Languages are filled in from
    // `profile` automatically. Add any extra rows here:
    extraInfo: [
      // { label: "Freelance", value: "Available" },
    ],
  },

  experience: {
    title: "My Experience",
    description:
      "With a diverse background in software engineering, I have successfully contributed to projects across multiple domains. My experience includes developing robust applications, enhancing system performance, and collaborating with cross-functional teams to deliver innovative solutions. I am committed to continuous improvement and leveraging technology to meet business objectives.",
    items: [
      {
        company: "Bank of America",
        position: "Software Engineer I A",
        duration: "Aug, 2024 - Present",
      },
      {
        company: "Bank of America",
        position: "Software Engineer I B",
        duration: "Jun, 2022 - Aug, 2024",
      },
      {
        company: "Montbleu Technologies",
        position: "Full Stack Developer Intern",
        duration: "Mar, 2022 - Jun, 2022",
      },
      {
        company: "The Sparks Foundation",
        position: "Data Sci. & Biz. Analytics Intern",
        duration: "Jan, 2021 - Feb, 2021",
      },
    ],
  },

  education: {
    title: "My Education",
    description: "",
    items: [
      {
        institution: "VIT Bhopal University",
        degree: "B.Tech, CSE",
        duration: "2018 - 2022",
      },
      {
        institution: "St. Xavier's High School",
        degree: "Higher Secondary Certificate (12th)",
        duration: "2015 - 2017",
      },
      {
        institution: "St. Xavier's High School",
        degree: "Secondary School Certificate (10th)",
        duration: "2013 - 2015",
      },
    ],
  },

  skills: {
    title: "My Skills",
    description:
      "Proficient in full stack development, skilled in the technologies below to create efficient and scalable solutions.",
    items: [
      { icon: "html", name: "HTML5" },
      { icon: "css", name: "CSS3" },
      { icon: "javascript", name: "JavaScript" },
      { icon: "react", name: "React.js" },
      { icon: "python", name: "Python" },
      { icon: "java", name: "Java" },
      { icon: "nodejs", name: "Node.js" },
      { icon: "figma", name: "Figma" },
      { icon: "flask", name: "Flask" },
      { icon: "django", name: "Django" },
      { icon: "nextjs", name: "Next.js" },
      { icon: "express", name: "Express.js" },
      { icon: "tailwind", name: "Tailwind CSS" },
      { icon: "bootstrap", name: "Bootstrap" },
      { icon: "mui", name: "Material UI" },
      { icon: "mysql", name: "SQL" },
      { icon: "mongodb", name: "MongoDB" },
      { icon: "ansible", name: "Ansible" },
      { icon: "postman", name: "Postman" },
    ],
  },

  // ---------------------------------------------------------------
  // Certificates page (newest first)
  // ---------------------------------------------------------------
  certificates: [
    {
      title: "RDBMS - Database Fundamentals",
      issued: "Dec, 2022",
      organization: "IBM",
      url: "https://courses.etrain.skillsnetwork.site/certificates/c2053f1f56d64dffb05273aea4e5e4de",
    },
    {
      title: "Agile Methodologies",
      issued: "Nov, 2022",
      organization: "IBM",
      url: "https://courses.etrain.skillsnetwork.site/certificates/f595ec2ca43d4f6cb6142f3b9dfef9f3",
    },
    {
      title: "DevOps Fundamentals",
      issued: "Nov, 2022",
      organization: "IBM",
      url: "https://courses.etrain.skillsnetwork.site/certificates/2ae2d755f32a45198ff24c53c6039b30",
    },
    {
      title: "NASSCOM certified Associate Analytics",
      issued: "Jun, 2021",
      organization: "NASSCOM",
      url: "https://drive.google.com/file/d/1OhPCeVrOlpKezs7XfyWxGcljycAaoXeD/view?usp=sharing",
    },
    {
      title: "Python and Django Full Stack Web Developer Bootcamp",
      issued: "Jan, 2021",
      organization: "Udemy",
      url: "https://ude.my/UC-e5d07f09-7dfd-4813-bcd8-eb742987bb5a/",
    },
    {
      title: "MERN Stack Front To Back: Full Stack React, Redux & Node.js",
      issued: "Aug, 2020",
      organization: "Udemy",
      url: "https://ude.my/UC-5f2d1958-2db5-42cb-867b-f28e4f846adb/",
    },
    {
      title: "Machine Learning Specialization",
      issued: "Jul, 2020",
      organization: "Coursera",
      url: "https://www.coursera.org/account/accomplishments/specialization/36VSHZKP657X",
    },
    {
      title: "Modern React with Redux",
      issued: "Jun, 2020",
      organization: "Udemy",
      url: "https://ude.my/UC-f31cbbf7-6d2b-4695-90bc-bea1b7eab7e8/",
    },
    {
      title: "Natural Language Processing in TensorFlow",
      issued: "Jun, 2020",
      organization: "Coursera",
      url: "https://coursera.org/verify/PTTMM6XJZ32K",
    },
    {
      title: "Deep Learning Specialization",
      issued: "Apr, 2020",
      organization: "Coursera",
      url: "https://coursera.org/verify/specialization/87Q62WLGSNX7",
    },
    {
      title: "The Web Developer Bootcamp",
      issued: "Apr, 2020",
      organization: "Udemy",
      url: "https://ude.my/UC-c0289606-9482-47f5-a687-2953de31b4dd",
    },
  ],

  // ---------------------------------------------------------------
  // Projects page
  // ---------------------------------------------------------------
  projects: [
    {
      category: "Natural Language Processing",
      title: "NLP BASED FACEBOOK CHATBOT FOR MP TRAVEL AND TOURISM",
      description:
        "This smart chatbot is capable of engaging in conversation with general people similar to a human being and helps the tourists to guide them and provide information about different tourist places in MP to help them have a smooth journey throughout.",
      stack: [
        "Python",
        "Flask",
        "NLTK",
        "TensorFlow",
        "Scikit-learn",
        "Keras",
        "Pandas",
        "Matplotlib",
        "Facebook API",
        "Ngrok",
        "Numpy",
        "Google Colab",
      ],
      image: "/assets/project/NLP.png",
      role: "Team Lead",
      github:
        "https://github.com/TheSumitTiwari/MP-Travel-and-Tourism-Facebook-Chatbot",
      documents:
        "https://drive.google.com/file/d/1ts4XjKl9lBpmi-VNMcngcL_QMb7DoRpm/view?usp=sharing",
    },
    {
      category: "Web Application & ML",
      title: "ComRed",
      description:
        "Comred is a Web Application that uses Advanced ML models to predict the most probable Prognosis or Diagnosis of diseases based solely on an individual’s early symptoms.",
      stack: [
        "EJS",
        "CSS",
        "Python",
        "Javascript",
        "Node JS",
        "Express JS",
        "Semantic UI",
        "MongoDB",
        "TensorFlow",
        "Scikit-learn",
        "Keras",
        "Pandas",
        "Numpy",
        "Matplotlib",
        "Google Colab",
      ],
      image: "/assets/project/comred.png",
      role: "Team Lead",
      github: "https://github.com/TheSumitTiwari/COMRED",
      documents:
        "https://docs.google.com/presentation/d/1Su5Knb243B079mP8qI_P7Xg49wlDmfp4A0fYbpODGK8/edit?usp=sharing",
    },
    {
      category: "Desktop Application",
      title: "dataM",
      description:
        "It is a desktop application for state government school management. It consists of 4 user levels state, district, block, and school. It works offline as well as online using two-way synchronization of local and remote databases.",
      stack: [
        "HTML 5",
        "CSS 3",
        "Javascript",
        "Node JS",
        "Electron JS",
        "Semantic UI",
        "PouchDB",
        "CouchDB",
      ],
      image: "/assets/project/dataM.png",
      role: "Team Lead",
      github: "https://github.com/TheSumitTiwari/dataM",
      documents:
        "https://docs.google.com/presentation/d/1HrioQ1REY9WQegtCWsfU6KNzJ7cerQQR/edit?usp=sharing&ouid=112571736100424951370&rtpof=true&sd=true",
    },
    {
      category: "Web Application",
      title: "askQ",
      // TODO: this is a copy of dataM's description — replace with askQ's real one
      description:
        "It is a desktop application for state government school management. It consists of 4 user levels state, district, block, and school. It works offline as well as online using two-way synchronization of local and remote databases.",
      stack: [
        "HTML 5",
        "CSS 3",
        "Javascript",
        "Node JS",
        "Express JS",
        "Bootstrap",
        "MongoDB",
      ],
      image: "/assets/project/askQ.jpeg",
      role: "Team Lead",
      github: "https://github.com/TheSumitTiwari/AskQ",
      documents: "",
    },
  ],
};

export default portfolio;
