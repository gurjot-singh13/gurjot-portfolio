export type Project = {
    title: string;
    featuredVariant?: "detailed" | "showcase";
    description?: string;
    tagline?: string;
    problem?: string;
    solution?: string;
    techStack?: string[];
    features?: string[];
    github?: string;
    learnMore?: string;
    screenshots?: { src: string; alt: string }[];
  };
  
  export const portfolio = {
    name: "Gurjot Singh Khanuja",
    title: "Computer Engineering Undergraduate | AI & Software Development Enthusiast",
  
    tagline:
      "Building AI-powered applications, accessibility-focused solutions, and intelligent software systems.",
  
    github: "https://github.com/gurjot-singh13",
    linkedin: "https://www.linkedin.com/in/gurjot-singh-khanuja",
    email: "gurjotkhanuja3@gmail.com",
    resume: "/resume.pdf",
  
    projects: [
      {
        title: "SignSense",
        featuredVariant: "detailed",
        tagline: "AI-Powered Sign Language Recognition System",
        problem:
          "Communication barriers between hearing-impaired individuals and non-sign language users.",
        solution:
          "Developed an AI-powered application capable of recognizing American Sign Language gestures and translating them into readable text.",
        techStack: ["TypeScript", "React", "AI/ML", "Computer Vision"],
        features: [
          "Real-time sign detection",
          "Gesture classification",
          "Accessibility-focused design",
          "Interactive user interface",
        ],
        github: "https://github.com/gurjot-singh13/SignSense",
        learnMore: "https://github.com/gurjot-singh13/SignSense",
        screenshots: [
          {
            src: "/projects/signsense/screenshot1.png",
            alt: "SignSense home screen with sign language recognition interface",
          },
          {
            src: "/projects/signsense/screenshot2.png",
            alt: "SignSense real-time gesture detection view",
          },
          {
            src: "/projects/signsense/screenshot3.png",
            alt: "SignSense translation output display",
          },
          {
            src: "/projects/signsense/screenshot4.png",
            alt: "SignSense accessibility-focused UI layout",
          },
          {
            src: "/projects/signsense/screenshot5.png",
            alt: "SignSense interactive controls and settings",
          },
        ],
      },
      {
        title: "AI Travel Planner",
        featuredVariant: "showcase",
        description:
          "AI-powered travel planning platform that generates personalized itineraries based on budget, season, trip duration, and preferences.",
        problem:
          "Planning trips manually is time-consuming and often results in inefficient itineraries.",
        techStack: [
          "Python",
          "Streamlit",
          "Google Gemini",
          "JSON",
          "Machine Learning",
        ],
        github: "https://github.com/gurjot-singh13/GenAI-Travel-Planner",
                screenshots: [
          {
            src: "/projects/travelplanner/screenshot1.png",
            alt: "AI Travel Planner itinerary generation dashboard",
          },
          {
            src: "/projects/travelplanner/screenshot2.png",
            alt: "AI Travel Planner trip preferences input",
          },
          {
            src: "/projects/travelplanner/screenshot3.png",
            alt: "AI Travel Planner personalized travel recommendations",
          },
          {
            src: "/projects/travelplanner/screenshot4.png",
            alt: "AI Travel Planner budget and season planning view",
          },
          {
            src: "/projects/travelplanner/screenshot5.png",
            alt: "AI Travel Planner generated itinerary output",
          },
        ],
      },
      {
        title: "Phoenix Care",
        description:
          "Full-stack healthcare assistance platform built to simplify patient support workflows and improve access to medical information for underserved users.",
        problem:
          "Accessing healthcare information and assistance can be fragmented and inefficient.",
        techStack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
        github: "https://github.com/gurjot-singh13/Phoenix-Care",
        screenshots: [
          {
            src: "/projects/phoenixcare/screenshot1.png",
            alt: "Phoenix Care healthcare assistance home screen",
          },
          {
            src: "/projects/phoenixcare/screenshot2.png",
            alt: "Phoenix Care patient support workflow",
          },
          {
            src: "/projects/phoenixcare/screenshot3.png",
            alt: "Phoenix Care accessibility-focused interface",
          },
          {
            src: "/projects/phoenixcare/screenshot4.png",
            alt: "Phoenix Care healthcare information dashboard",
          },
          {
            src: "/projects/phoenixcare/screenshot5.png",
            alt: "Phoenix Care patient assistance features",
          },
        ],
      },
    ] satisfies Project[],
  };
  
  export function getProjectPreview(project: Project) {
    return project.screenshots?.[0];
  }
  
  export const detailedFeaturedProject = portfolio.projects.find(
    (p) => p.featuredVariant === "detailed",
  );
  
  export const showcaseFeaturedProject = portfolio.projects.find(
    (p) => p.featuredVariant === "showcase",
  );
  
  export const projectsSection = portfolio.projects.filter(
    (p) => !p.featuredVariant,
  );