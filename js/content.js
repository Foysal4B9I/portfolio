// Single source of truth: all visible text and accessible labels.
// Student feedback stack/features/link await owner details. Other project stacks are not inferred.
// Portrait intentionally disabled: current composite has visible artifacts.
export default {
  "name": "Foysal Mahmood",
  "heroWord": "FOYSAL",
  "initials": "FM",
  "tagline": "Cloud Computing Student & Curious Builder",
  "shortBio": "I'm Foysal, an IT diploma student at Nilai University who enjoys turning ideas into working projects, from web pages to databases to cloud deployments.",
  "aboutBio": [
    "I'm Foysal Mahmood, a Diploma in IT student at Nilai University in Nilai, Negeri Sembilan, Malaysia, currently focusing on cloud computing. Rather than specializing in a single area, I've built a broad foundation across web development (HTML, CSS), databases (SQL) and programming (Python), and I enjoy seeing how these pieces fit together in a real project.",
    "Right now I'm learning how modern applications are packaged and deployed using Docker and Kubernetes. This portfolio is part of that journey: it's a website I built and prepared for containerization and deployment on a local Kubernetes cluster. I learn best by building, breaking things, and fixing them, and I'm looking for opportunities to grow into a cloud-focused role."
  ],
  "location": "Nilai, Negeri Sembilan, Malaysia",
  "education": "Diploma in IT · Nilai University",
  "skills": [
    {
      "group": "Cloud & DevOps (learning)",
      "items": [
        "Docker",
        "Kubernetes",
        "Linux basics"
      ]
    },
    {
      "group": "Web",
      "items": [
        "HTML",
        "CSS",
        "JavaScript basics"
      ]
    },
    {
      "group": "Data",
      "items": [
        "SQL",
        "Databases"
      ]
    },
    {
      "group": "Programming",
      "items": [
        "Python"
      ]
    },
    {
      "group": "Tools",
      "items": [
        "Git",
        "GitHub"
      ]
    }
  ],
  "stats": [
    {
      "value": 2,
      "label": "Kubernetes replicas"
    },
    {
      "value": 30080,
      "label": "NodePort"
    },
    {
      "value": 4,
      "label": "Skill areas"
    }
  ],
  "projects": [
    {
      "title": "Vibe’N’Pour",
      "description": "A completed business website presenting mobile bars, custom drinks and event services, with service information and an event enquiry journey.",
      "tech": [],
      "link": "https://vibenpour.com/"
    },
    // TODO: Foysal to fill in the repository URL, technologies and 2-3 features.
    {
      "title": "Student Feedback Management System",
      "description": "A completed student feedback management project.",
      "tech": [],
      "link": ""
    },
    {
      "title": "This Portfolio",
      "description": "A procedural 3D portfolio with locally bundled assets, a Dockerfile and Kubernetes manifests. Verified running in a Docker container and on a two-replica Kubernetes deployment exposed through NodePort 30080.",
      "tech": [
        "HTML",
        "CSS",
        "JavaScript",
        "Three.js",
        "Docker",
        "Kubernetes"
      ],
      "link": "https://github.com/Foysal4B9I"
    },
    {
      "title": "Infotainment World",
      "description": "An information and entertainment website project exploring topics from entertainment stories to technology news.",
      "tech": [],
      "link": "https://freelancerfoysal93.wixsite.com/ai-robotics-portfoli/projects"
    },
    {
      "title": "Travosphere",
      "description": "A travel website project featuring destination guides, travel tips and inspiration for planning journeys.",
      "tech": [],
      "link": "https://freelancerfoysal93.wixsite.com/ai-robotics-portfoli/projects"
    }
  ],
  "contact": {
    "email": "foysal.mahmood133@gmail.com",
    "socials": [
      {
        "name": "GitHub",
        "url": "https://github.com/Foysal4B9I",
        "enabled": true
      },
      {
        "name": "LinkedIn",
        "url": "https://www.linkedin.com/in/foysal-mahmood-2931263a7/",
        "enabled": true
      },
      {
        "name": "Facebook",
        "url": "https://www.facebook.com/foysal.mahmood.9400",
        "enabled": false
      },
      {
        "name": "Instagram",
        "url": "https://www.instagram.com/foysal_in_shadow",
        "enabled": false
      }
    ]
  },
  "footer": "EC 2325 – Introduction to Cloud Computing · Containerized with Docker, deployed on Kubernetes",
  "portrait": {
    "enabled": false,
    "src": "assets/profile.jpg",
    "alt": "Portrait of Foysal Mahmood"
  },
  "ui": {
    "title": "Foysal Mahmood — Cloud Computing Portfolio",
    "skip": "Skip to content",
    "homeLabel": "Portfolio home",
    "navigationLabel": "Main navigation",
    "progressLabel": "Section navigation",
    "header": "INDEPENDENT EXPLORATIONS",
    "topline": "FROM INTERFACE TO INFRASTRUCTURE",
    "edition": "EC 2325 / PERSONAL PORTFOLIO",
    "explore": "Explore",
    "focus": "IN FOCUS",
    "preview": "A small site. A complete deployment.",
    "viewProject": "View project",
    "scroll": "SCROLL TO DISCOVER",
    "aboutLabel": "THE PERSON BEHIND THE PROCESS",
    "aboutTitle": "Curiosity. Made practical.",
    "skillsLabel": "SMALL TOOLS. BIG POSSIBILITIES.",
    "skillsTitle": "Know the layers. Build the system.",
    "projectLabel": "PROJECT NOTEBOOK",
    "projectTitle": "Ideas, made tangible.",
    "contactLabel": "THE NEXT CHAPTER",
    "contactTitle": "Let’s build something thoughtful.",
    "back": "BACK TO TOP",
    "numeral": "01",
    "counterNote": "Configuration targets; four skill areas plus supporting tools."
  },
  "sections": [
    {
      "id": "hero",
      "nav": "Home",
      "headline": "FOYSAL"
    },
    {
      "id": "about",
      "nav": "About",
      "headline": "ABOUT"
    },
    {
      "id": "skills",
      "nav": "Stack",
      "headline": "STACK"
    },
    {
      "id": "projects",
      "nav": "Work",
      "headline": "DEPLOYED"
    },
    {
      "id": "contact",
      "nav": "Contact",
      "headline": "NEXT"
    }
  ]
};
