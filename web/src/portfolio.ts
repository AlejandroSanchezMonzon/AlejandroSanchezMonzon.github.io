import spanish from "../cv.json"
import english from "../cv_english.json"

export type Language = "es" | "en"
export type Portfolio = typeof spanish

export const portfolios: Record<Language, Portfolio> = { es: spanish, en: english }
export const featuredSkills = new Set(["Python", "SQL", "PySpark", "Azure", "Azure Data Factory"])

export const languagePaths = { es: "/", en: "/en/" }

export const cvPaths: Record<Language, string> = {
  es: "/cv-alejandro-sanchez-monzon.pdf",
  en: "/cv-alejandro-sanchez-monzon-en.pdf",
}

export const copy = {
  es: {
    title: "Portafolio de",
    about: "Sobre mí",
    experience: "Experiencia laboral",
    education: "Educación",
    certifications: "Certificaciones",
    projects: "Proyectos",
    skills: "Habilidades",
    featuredSkill: "Habilidad destacada",
    present: "Actual",
    preferences: "Opciones del portfolio",
    contact: "Contacto",
    emailLabel: "Correo",
    phoneLabel: "Teléfono",
    downloadCv: "Descargar CV",
    theme: "Modo oscuro",
    view: (name: string) => `Ver ${name}`,
    email: (name: string, address: string) => `Enviar un correo a ${name} (${address})`,
    phone: (name: string, number: string) => `Llamar a ${name} (${number})`,
    social: (name: string, network: string) => `Visitar el perfil de ${name} en ${network}`,
    project: (name: string) => `Ver el proyecto ${name}`,
    sourceLink: "Ver código",
    source: (name: string) => `Ver código de ${name}`,
    commandHint: "Pulsa Ctrl/Cmd + K para abrir la paleta de comandos.",
    commandSearch: "Buscar comando",
    print: "Imprimir",
    actions: "Acciones",
    commandLegend: [" para seleccionar", " para navegar", " para cerrar"],
  },
  en: {
    title: "Portfolio of",
    about: "About me",
    experience: "Work experience",
    education: "Education",
    certifications: "Certifications",
    projects: "Projects",
    skills: "Skills",
    featuredSkill: "Featured skill",
    present: "Present",
    preferences: "Portfolio controls",
    contact: "Contact",
    emailLabel: "Email",
    phoneLabel: "Phone",
    downloadCv: "Download CV",
    theme: "Dark mode",
    view: (name: string) => `View ${name}`,
    email: (name: string, address: string) => `Email ${name} (${address})`,
    phone: (name: string, number: string) => `Call ${name} (${number})`,
    social: (name: string, network: string) => `View ${name}’s ${network} profile`,
    project: (name: string) => `View the ${name} project`,
    sourceLink: "View code",
    source: (name: string) => `View code for ${name}`,
    commandHint: "Press Ctrl/Cmd + K to open the command palette.",
    commandSearch: "Search commands",
    print: "Print",
    actions: "Actions",
    commandLegend: [" to select", " to navigate", " to close"],
  },
}
