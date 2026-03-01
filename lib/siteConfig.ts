export const siteConfig = {
  name: "Chidiogo Mbama",
  title: "Digital Media Specialist & Multimedia Storyteller",
  description:
    "A multimedia storyteller and digital media specialist using motion, narrative, and creative technology to build experiences that connect, engage, and inspire.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://chidiogombama.com",
  email: "winifredmbama@gmail.com",
  phone: "08027291641",
  location: "Lekki, Lagos, Nigeria",
  socials: {
    linkedin: "https://www.linkedin.com/in/chidiogo-mbama-153630270/",
    instagram: "https://instagram.com/chidiogombama",
    github: "https://github.com/bbgayda",
  },
  education: {
    school: "Pan Atlantic University",
    location: "Ibeju-Lekki, Lagos",
    degree: "BSc Information Science and Media Studies",
    level: "300 Level",
    cgpa: "4.80/5.00",
  },
  // Anchor-based nav for single-page scroll experience
  nav: [
    { label: "Home",       href: "/#home" },
    { label: "About",      href: "/#about" },
    { label: "Projects",   href: "/#projects" },
    { label: "Contact",    href: "/#contact" },
  ],
};
