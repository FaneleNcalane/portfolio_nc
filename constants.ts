import { ContactInfo, Education, Project, Skill } from './types';

export const CONTACT_INFO: ContactInfo = {
  name: "Fanelesibonge Ronald Ncalane",
  email: "17ncalane@gmail.com",
  mobile: "+2776 893 7135",
  github: "https://github.com/FaneleNcalane",
  linkedin: "https://linkedin.com/in/fanelesibonge-ncalane" // Placeholder
};

export const EDUCATION: Education[] = [
  {
    institution: "University of KwaZulu Natal",
    degree: "BCom Finance, Information Systems & Technology"
  }
];

export const SKILLS: Skill[] = [
  // Languages
  { name: "C#", category: "Languages", level: 85 },
  { name: "Java", category: "Languages", level: 80 },
  { name: "Python", category: "Languages", level: 82 },
  { name: "JavaScript", category: "Languages", level: 80 },
  { name: "VB.NET", category: "Languages", level: 75 },
  { name: "SQL", category: "Languages", level: 90 },
  
  // Frameworks
  { name: ".NET", category: "Frameworks", level: 85 },
  { name: "React", category: "Frameworks", level: 75 },
  
  // Tools
  { name: "Power BI", category: "Tools", level: 75 },
  { name: "Excel", category: "Tools", level: 95 },
  { name: "MySQL", category: "Tools", level: 88 },
  { name: "Figma", category: "Tools", level: 80 },
  
  // Platforms
  { name: "Visual Studio Code", category: "Platforms", level: 90 },
  { name: "Firebase", category: "Platforms", level: 75 },
  { name: "IntelliJ IDEA", category: "Platforms", level: 80 },
  
  // Soft Skills
  { name: "Problem Solving", category: "Soft Skills", level: 100 },
  { name: "Communication", category: "Soft Skills", level: 95 },
  { name: "Planning", category: "Soft Skills", level: 90 }
];

export const PROJECTS: Project[] = [
  {
    id: "flowise-chatbot",
    title: "AI Intelligent Chatbot",
    description: "A specialized AI chatbot deployed using FlowiseAI to handle user inquiries and automate support workflows through natural language processing. Features seamless integration and adaptive conversational capabilities.",
    technologies: ["FlowiseAI", "LangChain", "LLM", "Automated Support"],
    githubUrl: "https://github.com/FaneleNcalane",
    demoUrl: "https://cloud.flowiseai.com/chatbot/2849eefd-69b0-41a5-aa1a-9b3c99aed54c",
    featured: true
  },
  {
    id: "jcms",
    title: "JCMS Service Delivery",
    description: "Report municipal faults directly to the City of Johannesburg's automated dispatch system. A streamlined web platform for citizen reporting and efficient municipal response management.",
    technologies: ["React", "JavaScript", "Vercel", "Web App"],
    githubUrl: "https://github.com/Blue-Xayton/JCMS",
    demoUrl: "https://jcms-phi.vercel.app/",
    featured: true
  },
  {
    id: "maizeguard",
    title: "MaizeGuard Prototype",
    description: "A high-fidelity mobile application prototype designed for agricultural monitoring. Focuses on intuitive UI/UX for farmers to track crop health and environmental data.",
    technologies: ["Figma", "UI/UX Design", "Prototyping"],
    githubUrl: "https://www.figma.com/make/P3KYxbae3r0CMAxRxLMPGw/MaizeGuard-Mobile-App-Design--Copy---Copy-?p=f&t=cbZOYI60MMjlxGTC-0&fullscreen=1",
    demoUrl: "https://www.figma.com/make/P3KYxbae3r0CMAxRxLMPGw/MaizeGuard-Mobile-App-Design--Copy---Copy-?p=f&t=cbZOYI60MMjlxGTC-0&fullscreen=1",
    featured: true
  },
  {
    id: "youware-prototype",
    title: "Interactive Mobile Prototype",
    description: "A comprehensive mobile application prototype hosted on YouWare, demonstrating complex user flows and interactive interface design elements for a seamless user experience.",
    technologies: ["YouWare", "Mobile Design", "Prototyping", "UI/UX"],
    githubUrl: "https://github.com/FaneleNcalane",
    demoUrl: "https://youware.app/project/rkxkk8uhfp?enter_from=share&invite_code=PIUFE4DA6E",
    featured: true
  },
  {
    id: "inkosii-sentiment",
    title: "Sentiment Dashboard",
    description: "A data-driven web application built with Streamlit that performs real-time sentiment analysis. It visualizes textual data trends to provide actionable insights into user feedback and communication patterns.",
    technologies: ["Python", "Streamlit", "NLP", "Data Visualization"],
    githubUrl: "https://github.com/FaneleNcalane",
    demoUrl: "https://inkosii-sentiment-dashboard-app-vks37f.streamlit.app/",
    featured: true
  },
  {
    id: "4",
    title: "Personal Finance Tracker",
    description: "A web application for tracking personal expenses and income, helping users manage their budget effectively with visual charts.",
    technologies: ["JavaScript", "HTML/CSS", "LocalStorage"],
    githubUrl: "https://github.com/FaneleNcalane/finance-tracker",
    demoUrl: "https://fanelencalane.github.io/personal_financial_tracker/",
    featured: false
  }
];

export const BIOGRAPHY = `
I am a BCom Finance, Information Systems & Technology graduate from the University of KwaZulu Natal. 
My portfolio represents the synthesis of these disciplines—applying algorithmic precision to financial and business problems. 
Specializing in C#, .NET, and Data Analysis, I develop intelligent, data-driven systems that drive efficiency. 
Currently, I am expanding my expertise into AI and Machine Learning to build the next generation of financial technology solutions.
`;