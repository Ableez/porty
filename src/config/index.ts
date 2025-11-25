import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Ahmed Abdullahi - Software Engineer",
  author: "Ahmed Abdullahi",
  description:
    "Software engineer with 6+ years building web, mobile, and AI apps. I work across the full stack and focus on making things that work well and can grow.",
  lang: "en",
  siteLogo: "/ableez-small.webp",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "Twitter", href: "https://x.com/ableezz" },
    { text: "LinkedIn", href: "https://www.linkedin.com/in/ableez" },
    { text: "Github", href: "https://github.com/ableez" },
    { text: "Youtube", href: "https://youtube.com/@ableez" },
    { text: "Dribbble", href: "https://dribbble.com/ableez" },
    { text: "Behance", href: "https://www.behance.net/ableez" },
  ],
  socialImage: "/ableez-small.png",
  canonicalURL: "https://ableez.cloud",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Ahmed Abdullahi",
    specialty: "Software Engineer",
    summary:
      "Results-driven software engineer with over 6 years of experience designing and building scalable web, mobile, and AI-powered applications. Skilled in full-stack development, backend architecture, and machine learning workflows.",
    email: "ableez@outlook.com",
  },
  experience: [
    {
      company: "Asterix Design Agency",
      position: "Founder",
      startDate: "Jan 2024",
      endDate: "Present",
      summary: [
        "Built an online printing platform that lets users design and order custom print products.",
        "Created a design editor for business cards, flyers, and marketing materials.",
        "Integrated payment processing and order management for print fulfillment.",
        "Developed the full stack using Next.js, TypeScript, and PostgreSQL.",
      ],
    },
    {
      company: "AfterQuery",
      position: "Software Engineer",
      startDate: "Sep 2025",
      endDate: "Present",
      summary: [
        "Built automation scripts in Bash and Python for debugging and system recovery.",
        "Created DevOps challenges using Kubernetes and Terraform.",
        "Built test environments to evaluate how well AI agents handle DevOps tasks.",
        "Designed system failure scenarios to test AI problem-solving abilities.",
      ],
    },
    {
      company: "Alignerr",
      position: "AI Training Specialist",
      startDate: "Jul 2025",
      endDate: "Present",
      summary: [
        "Built AI training environments with custom tools and workflows.",
        "Created training tasks to improve AI reasoning and domain knowledge.",
        "Organized tasks by difficulty to better evaluate model performance.",
        "Provided feedback on AI outputs to improve training quality.",
      ],
    },
    {
      company: "Digigen Pro",
      position: "Founding Engineer & CTO",
      startDate: "Jan 2021",
      endDate: "Present",
      summary: [
        "Led technical strategy and built the product from the ground up.",
        "Created a quiz app that helps businesses capture leads and engage with their audience.",
        "Built web and mobile apps using React, Next.js, and React Native.",
        "Developed backend systems in Python for analytics and API integrations.",
      ],
    },
    {
      company: "Great Exchange",
      position: "Fullstack Engineer",
      startDate: "Jan 2023",
      endDate: "Present",
      summary: [
        "Contracted as a freelancer to build a web app for buying gift cards from users.",
        "Built a platform where customers can sell their gift cards directly to the company.",
        "Developed the full stack using React, Next.js, and TypeScript.",
        "Integrated payment processing and real-time gift card validation.",
      ],
    },
  ],
  projects: [
    {
      name: "Asterix Design Agency",
      summary:
        "An online printing platform that lets users design and order custom print products like business cards, flyers, and marketing materials.",
      linkPreview: "https://asterixda.cloud",
      image: "/asterix_symb.jpg", // Update with actual image
    },
    {
      name: "DigiQuiz",
      summary:
        "Built an embeddable lead-generation quiz system to enhance website engagement and conversions for businesses.",
      linkPreview: "https://www.digiquiz.fun",
      image: "/dgq-1.png",
    },
    {
      name: "Great Exchange",
      summary:
        "Built an embeddable lead-generation quiz system to enhance website engagement and conversions for businesses.",
      linkPreview: "https://www.greatexchange.io",
      image: "/gtx-1.png",
    },
  ],
  about: {
    description: `
      Hi, I'm Ahmed. I'm a software engineer who works as a contractor building AI training datasets and evaluation environments. I spend my days creating challenges and scenarios that help improve AI systems—mostly using Python, TypeScript, and React.

      I also run Asterix Design Agency, a subscription-based printing service for small businesses. We handle business cards, stickers, postcards, and marketing materials with design services included.

      Based in Lagos, Nigeria.
    `,
    image: "/ableez-big.jpg",
  },
};
