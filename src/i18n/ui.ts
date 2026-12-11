import type { Lang } from './config';

/**
 * Diccionario de textos de interfaz en los 3 idiomas.
 * Los nombres propios (certificaciones, tecnologías, eventos, nombre) se
 * mantienen en su forma universal y no se traducen.
 */
export const ui = {
  es: {
    // Navegación
    'nav.experience': 'Experiencia',
    'nav.projects': 'Proyectos',
    'nav.articles': 'Artículos',
    'nav.articles.short': 'Blog',
    'nav.talks': 'Charlas',
    'nav.community': 'Comunidad',
    'nav.courses': 'Cursos',
    'nav.certifications': 'Certificaciones',
    'nav.certifications.short': 'Certs',
    'nav.contact': 'Contacto',
    'nav.aria.main': 'Navegación principal',
    'nav.aria.mobile': 'Navegación móvil',
    'nav.aria.home': 'Ir al inicio',

    // Marca / sidebar
    'brand.role': 'Backend & Cloud Engineer',
    'sidebar.footer': 'Cloud & AI',
    'sidebar.toggle': 'Mostrar u ocultar menú lateral',
    'lang.switch': 'Cambiar idioma',
    'theme.toggle': 'Cambiar tema claro/oscuro',

    // Común
    'common.back': 'Volver',
    'footer.builtWith': 'Construido con Astro & Tailwind CSS.',

    // Meta por defecto
    'meta.home.title': 'Juan Manuel Hoyos Contreras | Backend & Cloud Engineer (AWS)',
    'meta.home.description': 'Juan Manuel Hoyos Contreras, Backend & Cloud Engineer en Colombia: AWS, Kubernetes, Terraform y DevOps. Proyectos, certificaciones, charlas y artículos técnicos.',

    // About
    'about.heading': 'Sobre mí',
    'about.role': 'Backend & Cloud Engineer | Java | AWS | Docker | Kubernetes',
    'about.location': 'Cali, Colombia',
    'about.bio':
      'Ingeniero de Sistemas con certificación AWS y formación en Backend Java. Enfocado en desarrollo y arquitectura de software, con experiencia en empresas nacionales y multinacionales de los sectores de servicios, financiero y tecnológico. Sólidos conocimientos en backend, AWS, bases de datos, Node.js y metodologías ágiles. AWS Certified Cloud Practitioner, DevOps Ambassador y AWS Student Builder Group Leader, construyendo comunidades AWS en el Valle del Cauca.',
    'about.highlight.1': 'Desarrollo backend escalable con Java y Spring Boot',
    'about.highlight.2': 'Arquitecturas cloud y serverless en AWS y GCP',
    'about.highlight.3': 'Contenedores y orquestación con Docker y Kubernetes',
    'about.highlight.4': 'Líder del AWS Student Builder Group Universidad del Valle',

    // Experience
    'exp.heading': 'Experiencia',
    'exp.subtitle': 'Trayectoria profesional y roles recientes',
    'exp.present': 'Presente',
    'exp.arknova.role': 'Software Developer',
    'exp.arknova.location': 'Cali, Colombia · Remoto',
    'exp.arknova.desc':
      'Diseño y desarrollo de arquitecturas backend escalables para aplicaciones móviles y web. Implementación de servicios cloud en AWS y Google Cloud Platform con arquitecturas serverless, pipelines CI/CD con GitHub Actions y soluciones orientadas a alta disponibilidad, seguridad y escalabilidad.',
    'exp.accenture.role': 'Custom Software Engineer',
    'exp.accenture.location': 'Medellín, Colombia · Remoto',
    'exp.accenture.desc':
      'Desarrollo y mantenimiento de aplicaciones Java a lo largo del ciclo completo de desarrollo, desde el análisis de requisitos hasta la implementación y pruebas. Desarrollo de módulos de integración con microservicios y contenedores, diagnóstico y resolución de problemas críticos de rendimiento en tiempo real, e implementación de pruebas automatizadas que mejoraron la estabilidad del código. Gestión de contenedores con Kubernetes en AWS EKS.',
    'exp.academiageek.role': 'Desarrollador Backend (Trainee)',
    'exp.academiageek.location': 'Medellín, Colombia · Remoto',
    'exp.academiageek.desc':
      'Diseño de la lógica y las soluciones backend para garantizar la correcta ejecución de las acciones solicitadas en sitios y aplicaciones web.',

    // Education
    'edu.heading': 'Formación',
    'edu.subtitle': 'Educación académica y formación continua',
    'edu.univalle.degree': 'Ingeniería de Sistemas',
    'edu.univalle.desc': 'Formación en ingeniería de software, sistemas distribuidos, arquitectura cloud y desarrollo backend.',
    'edu.globant.degree': 'Back-end Java',
    'edu.globant.desc': 'Programa intensivo de desarrollo backend con Java, Spring Boot, JUnit y bases de datos SQL.',
    'edu.sena.degree': 'Técnico en Sistemas',
    'edu.sena.desc': 'Formación técnica en programación y fundamentos de sistemas.',

    // TechStack
    'tech.heading': 'Tech Stack',
    'tech.subtitle': 'Tecnologías con las que trabajo día a día',
    'tech.cat.languages': 'Lenguajes',
    'tech.cat.backend': 'Backend & Data',
    'tech.cat.cloud': 'Cloud',
    'tech.cat.devops': 'DevOps & Contenedores',
    'tech.cat.observability': 'Observabilidad & Tooling',
    'tech.cat.mobile': 'Mobile & Metodologías',

    // Languages
    'langs.heading': 'Idiomas',
    'langs.subtitle': 'Idiomas que manejo profesionalmente',
    'langs.spanish': 'Español',
    'langs.german': 'Alemán',
    'langs.english': 'Inglés',
    'langs.level.native': 'Nativo',
    'langs.level.b2': 'Intermedio (B2)',
    'langs.level.a2': 'Básico (A2)',

    // Talks
    'talks.title': 'Charlas & Ponencias',
    'talks.subtitle': 'Conferencias, meetups y eventos en los que he participado como ponente',
    'talks.meta.description': 'Charlas y ponencias de Juan Hoyos sobre AWS, serverless, GitOps y comunidades cloud en conferencias y meetups.',
    'talks.view': 'Ver charla',
    'talks.back': 'Volver a Charlas',
    'talks.slides': 'Ver slides',
    'talks.video': 'Ver video',
    'talks.gallery': 'Fotografías del evento',
    'talks.gallery.empty': 'Aún no hay fotografías para esta charla.',
    'talks.gallery.aria': 'Galería de fotografías',
    'talks.photo.zoom': 'Ampliar fotografía',
    'talks.photo.alt': 'Fotografía',
    'talks.lightbox.close': 'Cerrar',
    'talks.lightbox.prev': 'Anterior',
    'talks.lightbox.next': 'Siguiente',

    // Certifications
    'certs.title': 'Certificaciones',
    'certs.subtitle': 'Mi aprendizaje continuo en cloud, DevOps y desarrollo, respaldado por credenciales verificables',
    'certs.meta.description': 'Certificaciones e insignias de Juan Hoyos en AWS, Google Cloud y Linux Foundation, con enlaces de verificación en Credly.',
    'certs.all': 'Todas',

    // Projects
    'projects.title': 'Arquitecturas & Proyectos',
    'projects.subtitle': 'Todos los proyectos clave y diseños de arquitectura',
    'projects.meta.description': 'Proyectos de Juan Hoyos en GitHub: GitOps con Argo CD, agentes de IA en AWS, workshops de contenedores, Kubernetes, Terraform y microservicios.',
    'projects.featured': 'Destacado',
    'projects.category.community': 'Comunidad y educación',
    'projects.category.community.desc': 'Talleres, plataformas y proyectos para la comunidad AWS y cloud native',
    'projects.category.ai': 'IA y agentes',
    'projects.category.ai.desc': 'Agentes, Kiro Powers y desarrollo asistido por IA',
    'projects.category.cloud': 'Cloud e infraestructura',
    'projects.category.cloud.desc': 'Laboratorios de redes, Kubernetes y observabilidad',
    'projects.code': 'Código',
    'projects.demo': 'Demo',

    // Articles
    'articles.title': 'Artículos',
    'articles.subtitle': 'Publicaciones técnicas y reflexiones sobre ingeniería de software',
    'articles.meta.description': 'Artículos técnicos de Juan Hoyos sobre AWS, Kubernetes, arquitectura de software, DevOps y migración a la nube.',
    'articles.read': 'Leer artículo',
    'articles.back': 'Volver a Artículos',
    'articles.toc': 'Tabla de contenidos',
    'articles.minutes': 'min de lectura',
    'articles.views': 'lecturas',
    'articles.view': 'lectura',
    'articles.top': 'Volver arriba',

    // Repositories
    'repos.title': 'Repositorios Destacados',
    'repos.subtitle': 'Open source y proyectos públicos en GitHub',
    'repos.meta.description': 'Repositorios open source de Juan Hoyos en GitHub: módulos de Terraform, constructs de CDK, plantillas GitOps y más.',

    // Community
    'community.title': 'Comunidad',
    'community.subtitle': 'Mi participación en la comunidad tech, open source y mentoría',
    'community.meta.description': 'Contribuciones de Juan Hoyos a la comunidad tech: AWS Cloud Club, eventos, mentorías y divulgación cloud.',
    'community.opensource.type': 'Open Source',
    'community.opensource.title': 'Contribuciones a proyectos open source',
    'community.opensource.desc': 'Mantenedor de módulos Terraform para AWS y contribuidor activo en herramientas del ecosistema Kubernetes y DevOps.',
    'community.mentoring.type': 'Mentoría',
    'community.mentoring.title': 'Mentoría técnica',
    'community.mentoring.desc': 'Mentorías individuales y grupales para desarrolladores en temas de arquitectura cloud, buenas prácticas y desarrollo de carrera.',
    'community.community.type': 'Comunidad',
    'community.community.title': 'Organizador de comunidades',
    'community.community.desc': 'Co-organizador de meetups locales de Cloud y DevOps en Colombia. Participación activa en AWS User Group y Kubernetes Community Days.',
    'community.content.type': 'Contenido',
    'community.content.title': 'Creación de contenido técnico',
    'community.content.desc': 'Publicación de artículos técnicos, hilos en X/Twitter y contenido educativo sobre arquitectura de software y cloud engineering.',

    // Contact
    'contact.title': 'Contacto',
    'contact.subtitle': '¿Tienes un proyecto en mente o quieres conectar? Hablemos.',
    'contact.meta.description': 'Contacta a Juan Manuel Hoyos Contreras para proyectos cloud, consultoría en AWS, charlas o colaboraciones.',
  },

  en: {
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.articles': 'Articles',
    'nav.articles.short': 'Blog',
    'nav.talks': 'Talks',
    'nav.community': 'Community',
    'nav.courses': 'Courses',
    'nav.certifications': 'Certifications',
    'nav.certifications.short': 'Certs',
    'nav.contact': 'Contact',
    'nav.aria.main': 'Main navigation',
    'nav.aria.mobile': 'Mobile navigation',
    'nav.aria.home': 'Go to home',

    'brand.role': 'Backend & Cloud Engineer',
    'sidebar.footer': 'Cloud & AI',
    'sidebar.toggle': 'Show or hide sidebar',
    'lang.switch': 'Change language',
    'theme.toggle': 'Toggle light/dark theme',

    'common.back': 'Back',
    'footer.builtWith': 'Built with Astro & Tailwind CSS.',

    'meta.home.title': 'Juan Manuel Hoyos Contreras | Backend & Cloud Engineer (AWS)',
    'meta.home.description': 'Juan Manuel Hoyos Contreras, Backend & Cloud Engineer from Colombia: AWS, Kubernetes, Terraform and DevOps. Projects, certifications, talks and technical articles.',

    'about.heading': 'About me',
    'about.role': 'Backend & Cloud Engineer | Java | AWS | Docker | Kubernetes',
    'about.location': 'Cali, Colombia',
    'about.bio':
      'Systems Engineer with AWS certification and a background in Backend Java. Focused on software development and architecture, with experience at national and multinational companies across the services, financial and technology sectors. Strong knowledge of backend, AWS, databases, Node.js and agile methodologies. AWS Certified Cloud Practitioner, DevOps Ambassador and AWS Student Builder Group Leader, building AWS communities in Valle del Cauca.',
    'about.highlight.1': 'Scalable backend development with Java and Spring Boot',
    'about.highlight.2': 'Cloud and serverless architectures on AWS and GCP',
    'about.highlight.3': 'Containers and orchestration with Docker and Kubernetes',
    'about.highlight.4': 'Leader of the AWS Student Builder Group Universidad del Valle',

    'exp.heading': 'Experience',
    'exp.subtitle': 'Professional background and recent roles',
    'exp.present': 'Present',
    'exp.arknova.role': 'Software Developer',
    'exp.arknova.location': 'Cali, Colombia · Remote',
    'exp.arknova.desc':
      'Design and development of scalable backend architectures for mobile and web applications. Implementation of cloud services on AWS and Google Cloud Platform with serverless architectures, CI/CD pipelines with GitHub Actions, and solutions focused on high availability, security and scalability.',
    'exp.accenture.role': 'Custom Software Engineer',
    'exp.accenture.location': 'Medellín, Colombia · Remote',
    'exp.accenture.desc':
      'Development and maintenance of Java applications throughout the full development lifecycle, from requirements analysis to implementation and testing. Built integration modules with microservices and containers, diagnosed and resolved critical real-time performance issues, and implemented automated tests that improved code stability. Managed containers with Kubernetes on AWS EKS.',
    'exp.academiageek.role': 'Backend Developer (Trainee)',
    'exp.academiageek.location': 'Medellín, Colombia · Remote',
    'exp.academiageek.desc':
      'Designed backend logic and solutions to ensure the correct execution of actions requested on websites and web applications.',

    'edu.heading': 'Education',
    'edu.subtitle': 'Academic background and continuous learning',
    'edu.univalle.degree': 'Systems Engineering',
    'edu.univalle.desc': 'Training in software engineering, distributed systems, cloud architecture and backend development.',
    'edu.globant.degree': 'Back-end Java',
    'edu.globant.desc': 'Intensive backend development program with Java, Spring Boot, JUnit and SQL databases.',
    'edu.sena.degree': 'Systems Technician',
    'edu.sena.desc': 'Technical training in programming and systems fundamentals.',

    'tech.heading': 'Tech Stack',
    'tech.subtitle': 'Technologies I work with every day',
    'tech.cat.languages': 'Languages',
    'tech.cat.backend': 'Backend & Data',
    'tech.cat.cloud': 'Cloud',
    'tech.cat.devops': 'DevOps & Containers',
    'tech.cat.observability': 'Observability & Tooling',
    'tech.cat.mobile': 'Mobile & Methodologies',

    'langs.heading': 'Languages',
    'langs.subtitle': 'Languages I use professionally',
    'langs.spanish': 'Spanish',
    'langs.german': 'German',
    'langs.english': 'English',
    'langs.level.native': 'Native',
    'langs.level.b2': 'Intermediate (B2)',
    'langs.level.a2': 'Basic (A2)',

    'talks.title': 'Talks & Speaking',
    'talks.subtitle': 'Conferences, meetups and events where I have participated as a speaker',
    'talks.meta.description': 'Talks by Juan Hoyos on AWS, serverless, GitOps and cloud communities at conferences and meetups.',
    'talks.view': 'View talk',
    'talks.back': 'Back to Talks',
    'talks.slides': 'View slides',
    'talks.video': 'Watch video',
    'talks.gallery': 'Event photos',
    'talks.gallery.empty': 'No photos for this talk yet.',
    'talks.gallery.aria': 'Photo gallery',
    'talks.photo.zoom': 'Enlarge photo',
    'talks.photo.alt': 'Photo',
    'talks.lightbox.close': 'Close',
    'talks.lightbox.prev': 'Previous',
    'talks.lightbox.next': 'Next',

    'certs.title': 'Certifications',
    'certs.subtitle': 'My continuous learning in cloud, DevOps and development, backed by verifiable credentials',
    'certs.meta.description': 'Certifications and badges of Juan Hoyos in AWS, Google Cloud and the Linux Foundation, verifiable on Credly.',
    'certs.all': 'All',

    'projects.title': 'Architectures & Projects',
    'projects.subtitle': 'All key projects and architecture designs',
    'projects.meta.description': 'Projects by Juan Hoyos on GitHub: GitOps with Argo CD, AI agents on AWS, container workshops, Kubernetes, Terraform and microservices.',
    'projects.featured': 'Featured',
    'projects.category.community': 'Community & education',
    'projects.category.community.desc': 'Workshops, platforms and projects for the AWS and cloud native community',
    'projects.category.ai': 'AI & agents',
    'projects.category.ai.desc': 'Agents, Kiro Powers and AI-assisted development',
    'projects.category.cloud': 'Cloud & infrastructure',
    'projects.category.cloud.desc': 'Networking, Kubernetes and observability labs',
    'projects.code': 'Code',
    'projects.demo': 'Demo',

    'articles.title': 'Articles',
    'articles.subtitle': 'Technical publications and reflections on software engineering',
    'articles.meta.description': 'Technical articles by Juan Hoyos on AWS, Kubernetes, software architecture, DevOps and cloud migration.',
    'articles.read': 'Read article',
    'articles.back': 'Back to Articles',
    'articles.toc': 'Table of contents',
    'articles.minutes': 'min read',
    'articles.views': 'views',
    'articles.view': 'view',
    'articles.top': 'Back to top',

    'repos.title': 'Featured Repositories',
    'repos.subtitle': 'Open source and public projects on GitHub',
    'repos.meta.description': 'Open source repositories by Juan Hoyos on GitHub: Terraform modules, CDK constructs, GitOps templates and more.',

    'community.title': 'Community',
    'community.subtitle': 'My involvement in the tech community, open source and mentoring',
    'community.meta.description': 'Contributions of Juan Hoyos to the tech community: AWS Cloud Club, events, mentoring and cloud outreach.',
    'community.opensource.type': 'Open Source',
    'community.opensource.title': 'Contributions to open source projects',
    'community.opensource.desc': 'Maintainer of Terraform modules for AWS and active contributor to tools in the Kubernetes and DevOps ecosystem.',
    'community.mentoring.type': 'Mentoring',
    'community.mentoring.title': 'Technical mentoring',
    'community.mentoring.desc': 'One-on-one and group mentoring for developers on cloud architecture, best practices and career development.',
    'community.community.type': 'Community',
    'community.community.title': 'Community organizer',
    'community.community.desc': 'Co-organizer of local Cloud and DevOps meetups in Colombia. Active participation in AWS User Group and Kubernetes Community Days.',
    'community.content.type': 'Content',
    'community.content.title': 'Technical content creation',
    'community.content.desc': 'Publishing technical articles, threads on X/Twitter and educational content about software architecture and cloud engineering.',

    'contact.title': 'Contact',
    'contact.subtitle': 'Have a project in mind or want to connect? Let\u2019s talk.',
    'contact.meta.description': 'Get in touch with Juan Manuel Hoyos Contreras for cloud projects, AWS consulting, talks or collaborations.',
  },

  de: {
    'nav.experience': 'Erfahrung',
    'nav.projects': 'Projekte',
    'nav.articles': 'Artikel',
    'nav.articles.short': 'Blog',
    'nav.talks': 'Vorträge',
    'nav.community': 'Community',
    'nav.courses': 'Kurse',
    'nav.certifications': 'Zertifizierungen',
    'nav.certifications.short': 'Zerts',
    'nav.contact': 'Kontakt',
    'nav.aria.main': 'Hauptnavigation',
    'nav.aria.mobile': 'Mobile Navigation',
    'nav.aria.home': 'Zur Startseite',

    'brand.role': 'Backend & Cloud Engineer',
    'sidebar.footer': 'Cloud & AI',
    'sidebar.toggle': 'Seitenleiste ein- oder ausblenden',
    'lang.switch': 'Sprache ändern',
    'theme.toggle': 'Helles/dunkles Thema wechseln',

    'common.back': 'Zurück',
    'footer.builtWith': 'Erstellt mit Astro & Tailwind CSS.',

    'meta.home.title': 'Juan Manuel Hoyos Contreras | Backend & Cloud Engineer (AWS)',
    'meta.home.description': 'Juan Manuel Hoyos Contreras, Backend & Cloud Engineer aus Kolumbien: AWS, Kubernetes, Terraform und DevOps. Projekte, Zertifizierungen, Vorträge und Fachartikel.',

    'about.heading': 'Über mich',
    'about.role': 'Backend & Cloud Engineer | Java | AWS | Docker | Kubernetes',
    'about.location': 'Cali, Kolumbien',
    'about.bio':
      'Systemingenieur mit AWS-Zertifizierung und einer Ausbildung in Backend Java. Fokussiert auf Softwareentwicklung und -architektur, mit Erfahrung bei nationalen und multinationalen Unternehmen in den Bereichen Dienstleistungen, Finanzen und Technologie. Fundierte Kenntnisse in Backend, AWS, Datenbanken, Node.js und agilen Methoden. AWS Certified Cloud Practitioner, DevOps Ambassador und AWS Student Builder Group Leader, der AWS-Communities in Valle del Cauca aufbaut.',
    'about.highlight.1': 'Skalierbare Backend-Entwicklung mit Java und Spring Boot',
    'about.highlight.2': 'Cloud- und Serverless-Architekturen auf AWS und GCP',
    'about.highlight.3': 'Container und Orchestrierung mit Docker und Kubernetes',
    'about.highlight.4': 'Leiter der AWS Student Builder Group Universidad del Valle',

    'exp.heading': 'Erfahrung',
    'exp.subtitle': 'Beruflicher Werdegang und aktuelle Positionen',
    'exp.present': 'Heute',
    'exp.arknova.role': 'Software Developer',
    'exp.arknova.location': 'Cali, Kolumbien · Remote',
    'exp.arknova.desc':
      'Entwurf und Entwicklung skalierbarer Backend-Architekturen für mobile und Web-Anwendungen. Implementierung von Cloud-Services auf AWS und Google Cloud Platform mit Serverless-Architekturen, CI/CD-Pipelines mit GitHub Actions und Lösungen mit Fokus auf Hochverfügbarkeit, Sicherheit und Skalierbarkeit.',
    'exp.accenture.role': 'Custom Software Engineer',
    'exp.accenture.location': 'Medellín, Kolumbien · Remote',
    'exp.accenture.desc':
      'Entwicklung und Wartung von Java-Anwendungen über den gesamten Entwicklungszyklus, von der Anforderungsanalyse bis zur Implementierung und zum Testen. Entwicklung von Integrationsmodulen mit Microservices und Containern, Diagnose und Behebung kritischer Echtzeit-Leistungsprobleme sowie Implementierung automatisierter Tests, die die Codestabilität verbesserten. Verwaltung von Containern mit Kubernetes auf AWS EKS.',
    'exp.academiageek.role': 'Backend-Entwickler (Trainee)',
    'exp.academiageek.location': 'Medellín, Kolumbien · Remote',
    'exp.academiageek.desc':
      'Entwurf der Backend-Logik und -Lösungen, um die korrekte Ausführung der auf Websites und Web-Anwendungen angeforderten Aktionen sicherzustellen.',

    'edu.heading': 'Ausbildung',
    'edu.subtitle': 'Akademische Ausbildung und kontinuierliches Lernen',
    'edu.univalle.degree': 'Systemingenieurwesen',
    'edu.univalle.desc': 'Ausbildung in Softwaretechnik, verteilten Systemen, Cloud-Architektur und Backend-Entwicklung.',
    'edu.globant.degree': 'Back-end Java',
    'edu.globant.desc': 'Intensives Backend-Entwicklungsprogramm mit Java, Spring Boot, JUnit und SQL-Datenbanken.',
    'edu.sena.degree': 'Techniker für Systeme',
    'edu.sena.desc': 'Technische Ausbildung in Programmierung und Systemgrundlagen.',

    'tech.heading': 'Tech Stack',
    'tech.subtitle': 'Technologien, mit denen ich täglich arbeite',
    'tech.cat.languages': 'Sprachen',
    'tech.cat.backend': 'Backend & Data',
    'tech.cat.cloud': 'Cloud',
    'tech.cat.devops': 'DevOps & Container',
    'tech.cat.observability': 'Observability & Tooling',
    'tech.cat.mobile': 'Mobile & Methoden',

    'langs.heading': 'Sprachen',
    'langs.subtitle': 'Sprachen, die ich beruflich verwende',
    'langs.spanish': 'Spanisch',
    'langs.german': 'Deutsch',
    'langs.english': 'Englisch',
    'langs.level.native': 'Muttersprache',
    'langs.level.b2': 'Mittelstufe (B2)',
    'langs.level.a2': 'Grundstufe (A2)',

    'talks.title': 'Vorträge & Reden',
    'talks.subtitle': 'Konferenzen, Meetups und Veranstaltungen, an denen ich als Sprecher teilgenommen habe',
    'talks.meta.description': 'Vorträge von Juan Hoyos über AWS, Serverless, GitOps und Cloud-Communities auf Konferenzen und Meetups.',
    'talks.view': 'Vortrag ansehen',
    'talks.back': 'Zurück zu Vorträgen',
    'talks.slides': 'Folien ansehen',
    'talks.video': 'Video ansehen',
    'talks.gallery': 'Fotos der Veranstaltung',
    'talks.gallery.empty': 'Noch keine Fotos für diesen Vortrag.',
    'talks.gallery.aria': 'Fotogalerie',
    'talks.photo.zoom': 'Foto vergrößern',
    'talks.photo.alt': 'Foto',
    'talks.lightbox.close': 'Schließen',
    'talks.lightbox.prev': 'Zurück',
    'talks.lightbox.next': 'Weiter',

    'certs.title': 'Zertifizierungen',
    'certs.subtitle': 'Mein kontinuierliches Lernen in Cloud, DevOps und Entwicklung, belegt durch verifizierbare Nachweise',
    'certs.meta.description': 'Zertifizierungen und Badges von Juan Hoyos in AWS, Google Cloud und der Linux Foundation, verifizierbar auf Credly.',
    'certs.all': 'Alle',

    'projects.title': 'Architekturen & Projekte',
    'projects.subtitle': 'Alle wichtigen Projekte und Architekturentwürfe',
    'projects.meta.description': 'Projekte von Juan Hoyos auf GitHub: GitOps mit Argo CD, KI-Agenten auf AWS, Container-Workshops, Kubernetes, Terraform und Microservices.',
    'projects.featured': 'Hervorgehoben',
    'projects.category.community': 'Community & Bildung',
    'projects.category.community.desc': 'Workshops, Plattformen und Projekte für die AWS- und Cloud-Native-Community',
    'projects.category.ai': 'KI & Agenten',
    'projects.category.ai.desc': 'Agenten, Kiro Powers und KI-gestützte Entwicklung',
    'projects.category.cloud': 'Cloud & Infrastruktur',
    'projects.category.cloud.desc': 'Labs zu Netzwerken, Kubernetes und Observability',
    'projects.code': 'Code',
    'projects.demo': 'Demo',

    'articles.title': 'Artikel',
    'articles.subtitle': 'Technische Veröffentlichungen und Gedanken zur Softwaretechnik',
    'articles.meta.description': 'Fachartikel von Juan Hoyos über AWS, Kubernetes, Softwarearchitektur, DevOps und Cloud-Migration.',
    'articles.read': 'Artikel lesen',
    'articles.back': 'Zurück zu Artikeln',
    'articles.toc': 'Inhaltsverzeichnis',
    'articles.minutes': 'Min. Lesezeit',
    'articles.views': 'Aufrufe',
    'articles.view': 'Aufruf',
    'articles.top': 'Nach oben',

    'repos.title': 'Ausgewählte Repositories',
    'repos.subtitle': 'Open Source und öffentliche Projekte auf GitHub',
    'repos.meta.description': 'Open-Source-Repositories von Juan Hoyos auf GitHub: Terraform-Module, CDK-Constructs, GitOps-Vorlagen und mehr.',

    'community.title': 'Community',
    'community.subtitle': 'Mein Engagement in der Tech-Community, Open Source und Mentoring',
    'community.meta.description': 'Beiträge von Juan Hoyos zur Tech-Community: AWS Cloud Club, Events, Mentoring und Cloud-Wissensvermittlung.',
    'community.opensource.type': 'Open Source',
    'community.opensource.title': 'Beiträge zu Open-Source-Projekten',
    'community.opensource.desc': 'Maintainer von Terraform-Modulen für AWS und aktiver Mitwirkender an Tools im Kubernetes- und DevOps-Ökosystem.',
    'community.mentoring.type': 'Mentoring',
    'community.mentoring.title': 'Technisches Mentoring',
    'community.mentoring.desc': 'Einzel- und Gruppenmentoring für Entwickler zu Cloud-Architektur, Best Practices und Karriereentwicklung.',
    'community.community.type': 'Community',
    'community.community.title': 'Community-Organisator',
    'community.community.desc': 'Mitorganisator lokaler Cloud- und DevOps-Meetups in Kolumbien. Aktive Teilnahme an der AWS User Group und den Kubernetes Community Days.',
    'community.content.type': 'Inhalte',
    'community.content.title': 'Erstellung technischer Inhalte',
    'community.content.desc': 'Veröffentlichung technischer Artikel, Threads auf X/Twitter und Lerninhalte zu Softwarearchitektur und Cloud Engineering.',

    'contact.title': 'Kontakt',
    'contact.subtitle': 'Hast du ein Projekt im Kopf oder möchtest dich vernetzen? Lass uns reden.',
    'contact.meta.description': 'Kontakt zu Juan Manuel Hoyos Contreras für Cloud-Projekte, AWS-Beratung, Vorträge oder Kooperationen.',
  },
} as const;

export type UIKey = keyof (typeof ui)['es'];

/** Devuelve una función de traducción para el idioma dado. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui.es as Record<string, string>)[key] ?? key;
  };
}
