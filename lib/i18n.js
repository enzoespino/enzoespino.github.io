export const translations = {
  es: {
    meta: {
      title: "Enzo Espiño - Portfolio",
      description:
        "Portfolio de Enzo Espiño. Desarrollador Full-Stack y estudiante de Ciberseguridad",
    },
    nav: {
      menuAria: "Secciones",
      langAria: "Idioma",
    },
    cv: { label: "Descargar CV", short: "CV", href: "/media/cv/esp.pdf" },
    pond: { hide: "Ocultar el fondo animado", show: "Mostrar el fondo animado" },
    theme: {
      toLight: "Cambiar a modo claro",
      toDark: "Cambiar a modo oscuro",
    },
    hero: {
      eyebrow: "Desarrollo Full Stack · Ciberseguridad",
      greeting: "Hey, soy Enzo.",
      timeLabel: "Madrid",
      currentlyLabel: "Actualmente",
      currentlyValue: "Desarrollador de software (V&V) en Indra",
      previouslyLabel: "Antes",
      previouslyValue: "Desarrollador de software (prácticas) en Headissue GmbH",
    },
    menu: [
      { id: "about", label: "Sobre mí" },
      { id: "projects", label: "Proyectos" },
      { id: "experience", label: "Experiencia" },
    ],
    // Esqueleto: el contenido real llega en las siguientes iteraciones.
    sections: {
      projects: {
        title: "Proyectos",
        updated: "Actualizado",
        items: [
          {
            name: "Zere Shell",
            repo: "enzoespino/zere-shell",
            status: "En desarrollo",
            // Respaldo si la API de GitHub no responde al compilar:
            version: "v0.6",
            license: "GPL-3.0",
            description:
              "Entorno de escritorio personal sobre CachyOS. La configuración del compositor Hyprland está en Lua y toda la shell en Quickshell (QML): barra, lanzador, notificaciones, panel de control, bloqueo de pantalla y fondos con tema claro/oscuro dinámico. Incluye instalador, perfiles por máquina (escritorio, portátil, VM) y una CLI propia, zere.",
            tags: ["Lua", "QML", "Hyprland", "Quickshell", "Bash", "CachyOS"],
          },
        ],
      },
      experience: {
        title: "Experiencia",
        items: [
          {
            company: "Indra Group",
            logo: "/media/experience/indra.png",
            role: "Desarrollador de pruebas (V&V)",
            place: "Madrid, España",
            period: "Nov 2026 – Actualidad",
            bullets: [
              "Verificación y validación (V&V) de software.",
              "Diseño y ejecución de pruebas para asegurar la calidad del software.",
              "Desarrollo de interfaces frontend con Angular.",
            ],
            tags: ["Java", "Angular", "JUnit", "SonarQube", "Postman", "Docker", "Git"],
          },
          {
            company: "Headissue GmbH",
            logo: "/media/experience/headissue.png",
            role: "Desarrollador de Software (prácticas)",
            place: "Múnich, Alemania",
            period: "Mar – Jun 2026",
            bullets: [
              "Creación de scripts en Forth para un microcontrolador.",
              "Gestión, mantenimiento y resolución de errores en un e-commerce basado en PrestaShop.",
              "Uso diario de Bash, SSH y Git.",
            ],
            tags: ["Forth", "PrestaShop", "Bash", "SSH", "Git"],
          },
          {
            company: "Pango Studio",
            logo: "/media/experience/pangostudio.png",
            role: "Desarrollador de Software y Analista de Datos (prácticas)",
            place: "Madrid, España",
            period: "Abr – May 2025",
            bullets: [
              "Desarrollo de scripts en Python.",
              "Despliegue de webs con PHP y WordPress.",
              "Gestión e integración de APIs.",
            ],
            tags: ["Python", "PHP", "WordPress", "APIs"],
          },
        ],
      },
      about: {
        title: "Sobre mí",
        stackGroups: [
          { label: "Lenguajes y frameworks", items: ["HTML", "CSS", "JavaScript", "Java", "Python", "PHP", "Bash", "Lua", "Node.js", "Angular", "WordPress", "MySQL"] },
          { label: "Testing, herramientas y sistemas", items: ["JUnit", "SonarQube", "Postman", "Git", "Docker", "Linux", "Windows", "Home Assistant"] },
        ],
        body: [
          "Desarrollador de software con experiencia internacional en desarrollo web, automatización y calidad de software. Desde noviembre de 2026 formo parte de Indra, trabajando como desarrollador de software enfocado en verificación y validación (V&V) y desarrollo de pruebas automatizadas en Java para sistemas críticos. Previamente desarrollé plataformas web y soluciones a medida en una agencia en Madrid y en una empresa tecnológica en Múnich.",
          "Fuera del trabajo, disfruto cacharreando con Linux, ciberseguridad y hardware desechado. Actualmente desarrollo y mantengo mi propio entorno de escritorio basado en CachyOS con Hyprland y un servidor doméstico.",
        ],
      },
    },
    contact: {
      items: [
        { id: "email", label: "Email", href: "mailto:enzo.espcor@gmail.com" },
        { id: "github", label: "GitHub", href: "https://github.com/enzoespino" },
        { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/enzoespino/" },
      ],
    },
    footer: {
      built: "Actualizado",
      contactTitle: "Hablemos",
    },
  },

  en: {
    meta: {
      title: "Enzo Espiño - Portfolio",
      description:
        "Enzo Espiño's Portfolio. Full-Stack Developer and Cybersecurity student",
    },
    nav: {
      menuAria: "Sections",
      langAria: "Language",
    },
    cv: { label: "Download CV", short: "CV", href: "/media/cv/eng.pdf" },
    pond: { hide: "Hide the animated background", show: "Show the animated background" },
    theme: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
    hero: {
      eyebrow: "Full Stack Development · Cybersecurity",
      greeting: "Hey, this is Enzo.",
      timeLabel: "Madrid",
      currentlyLabel: "Currently",
      currentlyValue: "Software Developer (V&V) at Indra",
      previouslyLabel: "Previously",
      previouslyValue: "Software Developer Intern at Headissue GmbH",
    },
    menu: [
      { id: "about", label: "About me" },
      { id: "projects", label: "Projects" },
      { id: "experience", label: "Experience" },
    ],
    sections: {
      projects: {
        title: "Projects",
        updated: "Updated",
        items: [
          {
            name: "Zere Shell",
            repo: "enzoespino/zere-shell",
            status: "In development",
            // Respaldo si la API de GitHub no responde al compilar:
            version: "v0.6",
            license: "GPL-3.0",
            description:
              "A personal desktop environment on top of CachyOS. The Hyprland compositor config is written in Lua and the whole shell in Quickshell (QML): bar, launcher, notifications, control panel, lock screen and wallpapers with a dynamic light/dark theme. It ships with an installer, per-machine profiles (desktop, laptop, VM) and its own CLI, zere.",
            tags: ["Lua", "QML", "Hyprland", "Quickshell", "Bash", "CachyOS"],
          },
        ],
      },
      experience: {
        title: "Experience",
        items: [
          {
            company: "Indra Group",
            logo: "/media/experience/indra.png",
            role: "Test Developer (V&V)",
            place: "Madrid, Spain",
            period: "Nov 2026 – Present",
            bullets: [
              "Software verification and validation (V&V).",
              "Designing and running tests to ensure software quality.",
              "Frontend interface development with Angular.",
            ],
            tags: ["Java", "Angular", "JUnit", "SonarQube", "Postman", "Docker", "Git"],
          },
          {
            company: "Headissue GmbH",
            logo: "/media/experience/headissue.png",
            role: "Software Developer (internship)",
            place: "Munich, Germany",
            period: "Mar – Jun 2026",
            bullets: [
              "Wrote Forth scripts for a microcontroller.",
              "Managed, maintained and fixed bugs in a PrestaShop-based e-commerce site.",
              "Daily work with Bash, SSH and Git.",
            ],
            tags: ["Forth", "PrestaShop", "Bash", "SSH", "Git"],
          },
          {
            company: "Pango Studio",
            logo: "/media/experience/pangostudio.png",
            role: "Software Developer and Data Analyst (internship)",
            place: "Madrid, Spain",
            period: "Apr – May 2025",
            bullets: [
              "Developed Python scripts.",
              "Deployed websites with PHP and WordPress.",
              "Managed and integrated APIs.",
            ],
            tags: ["Python", "PHP", "WordPress", "APIs"],
          },
        ],
      },
      about: {
        title: "About me",
        stackGroups: [
          { label: "Languages and frameworks", items: ["HTML", "CSS", "JavaScript", "Java", "Python", "PHP", "Bash", "Lua", "Node.js", "Angular", "WordPress", "MySQL"] },
          { label: "Testing, tools and systems", items: ["JUnit", "SonarQube", "Postman", "Git", "Docker", "Linux", "Windows", "Home Assistant"] },
        ],
        body: [
          "Software developer with international experience in web development, automation and software quality. Since November 2026 I have been part of Indra, working as a software developer focused on verification and validation (V&V) and on developing automated tests in Java for critical systems. Previously I built web platforms and custom solutions at an agency in Madrid and at a tech company in Munich.",
          "Outside of work, I enjoy tinkering with Linux, cybersecurity and discarded hardware. I currently develop and maintain my own desktop environment based on CachyOS with Hyprland, and a home server.",
        ],
      },
    },
    contact: {
      items: [
        { id: "email", label: "Email", href: "mailto:enzo.espcor@gmail.com" },
        { id: "github", label: "GitHub", href: "https://github.com/enzoespino" },
        { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/enzoespino/" },
      ],
    },
    footer: {
      built: "Updated",
      contactTitle: "Let's talk",
    },
  },
};
