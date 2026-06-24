// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';

import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';

import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';

import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';

import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';

// Experience Section Logo's
import project from './assets/company_logo/project.png'


// Education Section Logo's
import gni from './assets/education_logo/gni.png';
import lfs from './assets/education_logo/lfs.png'
import ni from './assets/education_logo/ni.png'


// Project Section Logo's
import portfolio from './assets/work_logo/portfolio.png';
import p1 from './assets/work_logo/p1.png'
import p2 from './assets/work_logo/p2.png'
import p3 from './assets/work_logo/p3.png'



export const SkillsInfo = [
  {
    
  title: 'Frontend',
  skills: [
    { name: 'HTML', logo: htmlLogo },
    { name: 'CSS', logo: cssLogo },
    { name: 'SASS', logo: sassLogo },
    { name: 'JavaScript', logo: javascriptLogo },
    { name: 'React JS', logo: reactjsLogo },
    { name: 'Redux', logo: reduxLogo },
    { name: 'Next JS', logo: nextjsLogo },
    { name: 'Tailwind CSS', logo: tailwindcssLogo },
    { name: 'Bootstrap', logo: bootstrapLogo },
  ],
},
  
  {
    title: 'Backend',
    skills: [
    
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      
      
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      
      { name: 'JavaScript', logo: javascriptLogo },
      
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      
    ],
  },
];

  export const experiences = [
    
    {
      id: 0,
      img:project,
      role: "Fullstack Developer",
      company: "CamelQ",
      date: " April 2025 - July 2025",
      desc: "Created a Mini-Project for our College named 'Campus Collab'  where i explored both Frontend and Backend Technology. Its a platform that allows like minded people to come and work on common project and idea. IT also has RBAC-Role Based Acces Control .",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
  ]
   
  
  export const education = [
    {
      id: 0,
      img:gni ,
      school: "Guru Nanak Institution",
      date: "Sept 2022 - May 2026",
      grade: " 8.43 CGPA",
      desc: "I have completed my bachelor in B.Tech CSE from Guru Nanak Institution, Hyderabard. During my time at GNI, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at Guru Nanak University has been instrumental in shaping my technical abilities and professional growth.",
      degree: "B.Tech - CSE",
    },
    {
      id: 1,
      img:lfs ,
      school: "Little Flower Secondary School",
      date: "2016 - 2019",
      grade: "3.3/4",
      desc: "I completed my School from LFS where I had the best experience of my student life with amazing study environment and Service.Choosing LFS was best part of my life ",
      degree: "Secondayr School",
    },
    {
      id: 2,
      img:ni ,
      school: "National Infotech College",
      date: "2019 - March 2021",
      grade: "3.26/4",
      desc: "I completed my class 12 education from National Infotech College, Birgunj, under the NEB board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "NEB(XII) - PCM with Computer Science",
    },
   
  ];
  
  export const projects = [
  
    {
      id: 1,
      title: "Personal Portfolio",
      description:
        "Portfolio is a personal portfolio website developed using React and Tailwind CSS to showcase my skills, projects, education, and professional journey. It provides visitors with an interactive overview of my technical expertise, project experience, and contact information through a responsive and modern user interface",
      image: portfolio,
      tags: ["React JS", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/DeveloperNoor/Portfolio.git",
      webapp:"https://portfolio-eta-six-65.vercel.app/",
      
      
    },
    {
      id: 2,
      title: "TaskFlow",
      description:"TaskFlow is a modern task management web application built with React that helps users organize, track, and manage their daily tasks efficiently. It features user authentication, task categorization, progress tracking, and an intuitive dashboard to improve productivity and workflow management.",
      image: p1,

      tags: ["React JS", "ZOD", "ReCharts", "Tailwind", "Context API","Toast", "JavaScript"],
      github: "https://github.com/DeveloperNoor/Taskflow-dashboard.git",
      webapp: "https://taskflow-dashboard-rust.vercel.app/",
    },
    
    
   
     
  ];  