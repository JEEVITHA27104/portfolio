const express = require('express');
const router = express.Router();

// Portfolio data - centralized
const portfolioData = {
  personal: {
    name: "Jeevitha V S",
    title: "Full Stack Developer | Web Developer | UI/UX Enthusiast",
    email: "vsjeevitha2006@gmail.com",
    phone: "+91 9092176739",
    linkedin: "linkedin.com/in/jeevitha-v-s-3352b12b0",
    github: "github.com/JEEVITHA27104",
    location: "Tiruvallur, Tamil Nadu, India",
    cgpa: "8.03"
  },
  skills: [
    { category: "Programming Languages", items: ["Java", "JavaScript"] },
    { category: "Frontend Technologies", items: ["HTML5", "CSS3", "JavaScript", "React.js"] },
    { category: "Backend Technologies", items: ["Node.js", "Express.js"] },
    { category: "Databases", items: ["MySQL", "MongoDB", "SQL"] },
    { category: "UI/UX Tools", items: ["Figma", "Wireframing", "Prototyping"] },
    { category: "Dev Tools", items: ["Git", "GitHub", "VS Code"] }
  ],
  projects: [
    {
      id: 1, title: "Personal Portfolio Website",
      tech: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
      desc: "Responsive full-stack portfolio website to showcase projects, skills, certifications, and achievements.",
      features: ["Responsive design", "Dynamic project management", "Contact form integration", "Database-driven display"],
      outcome: "Improved practical knowledge of full-stack development, API integration, and deployment."
    },
    {
      id: 2, title: "Student Management System",
      tech: ["HTML", "CSS", "JavaScript"],
      desc: "Web-based application to manage student information efficiently with complete CRUD functionality.",
      features: ["Add & update records", "Delete with validation", "Interactive UI", "Form validation"],
      outcome: "Enhanced understanding of CRUD operations and frontend development concepts."
    },
    {
      id: 3, title: "Banking Application",
      tech: ["Java"],
      desc: "Banking application simulating core banking operations with secure transaction handling.",
      features: ["Account creation", "Deposit & withdrawal", "Balance inquiry", "Secure transactions"],
      outcome: "Strengthened object-oriented programming and problem-solving skills."
    }
  ],
  education: [
    { degree: "B.E. Computer Science & Engineering", institution: "RMK College of Engineering and Technology", score: "8.03 CGPA", year: "2022–2026" },
    { degree: "Higher Secondary (Class XII)", institution: "Government Higher Secondary School", score: "83.83%", year: "2022" },
    { degree: "Secondary School (Class X)", institution: "Government Girls High School", score: "100%", year: "2020" }
  ],
  certifications: [
    { name: "Web Development Internship", issuer: "Wiztech Automation Solutions Pvt. Ltd.", icon: "🌐" },
    { name: "Soft Skills — Elite", issuer: "NPTEL", icon: "🏆" },
    { name: "Introduction to IoT — Elite Silver", issuer: "NPTEL", icon: "🥈" },
    { name: "NCRACT'25 Participation", issuer: "National Level Conference", icon: "📜" }
  ]
};

router.get('/portfolio', (req, res) => res.json({ success: true, data: portfolioData }));
router.get('/skills', (req, res) => res.json({ success: true, data: portfolioData.skills }));
router.get('/projects', (req, res) => res.json({ success: true, data: portfolioData.projects }));
router.get('/education', (req, res) => res.json({ success: true, data: portfolioData.education }));
router.get('/health', (req, res) => res.json({ success: true, status: 'Server is running', timestamp: new Date() }));

module.exports = router;
