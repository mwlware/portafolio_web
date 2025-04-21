export const navLinks = [
  {
    id: 1,
    name: 'Inicio',
    href: '#home',
  },
  {
    id: 2,
    name: 'Acerca de mi',
    href: '#about',
  },
  {
    id: 3,
    name: 'Mis proyectos',
    href: '#Projects',
  },

  {
    id: 4,
    name: 'Mi experiencia laboral',
    href: '#work',
  },
  {
    id: 5,
    name: 'Contactame',
    href: '#contact',
  },
  
];

// export const clientReviews = [
//   {
//     id: 1,
//     name: 'Emily Johnson',
//     position: 'Marketing Director at GreenLeaf',
//     img: 'assets/review1.png',
//     review:
//       'Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.',
//   },
//   {
//     id: 2,
//     name: 'Mark Rogers',
//     position: 'Founder of TechGear Shop',
//     img: 'assets/review2.png',
//     review:
//       'Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.',
//   },
//   {
//     id: 3,
//     name: 'John Dohsas',
//     position: 'Project Manager at UrbanTech ',
//     img: 'assets/review3.png',
//     review:
//       'I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.',
//   },
//   {
//     id: 4,
//     name: 'Ether Smith',
//     position: 'CEO of BrightStar Enterprises',
//     img: 'assets/review4.png',
//     review:
//       'Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.',
//   },
// ];

export const myProjects = [
  //Proyecto pascasio
  {
    title: 'Aplicación 3D para Denuncias Escolares',
    desc: 'Desarrollo de una aplicación web 3D para la recepción de denuncias escolares en colegios públicos de Boyacá.',
    subdesc:
    'Desarrollé una aplicación web en un entorno 3D para facilitar la recepción de denuncias por parte de niños en colegios públicos del departamento de Boyacá. Utilicé React.js, Tailwind CSS, Node.js, Express.js, Three.js y Vite, con una base de datos MySQL alojada en AWS. Además, integré elementos 3D diseñados en Blender para ofrecer una experiencia más inmersiva y amigable para los usuarios.',


    href: 'https://pascasio.vercel.app/',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/logo.png',
    logoStyle: {
      backgroundColor: '#0E1F38',
      border: '0.2px solid #0E2D58',
      boxShadow: '0px 0px 60px 0px #2F67B64D',
    },
    spotlight: '/assets/spotlight2.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'JavaScript',
        path: '/assets/js.png',
      },
      {
        id: 4,
        name: 'Framer Motion',
        path: '/assets/framer.png',
      },
      {
        id: 5,
        name: 'Express.js',
        path: '/assets/Express.png',
      },
      {
        id: 6,
        name: 'Node.js',
        path: '/assets/Node.js.png',
      },
      {
        id: 7,
        name: 'Three.js',
        path: '/assets/Three.js.png',
      },
      {
        id: 8,
        name: 'Mysql',
        path: '/assets/MySQL.png',
      },
      {
        id: 9,
        name: 'Vite',
        path: '/assets/Vite.png',
      }
    ],
  },
  //Proyecto Brinks
  {
    title: 'Conversión de PDF a Excel',
    desc: 'Automatización y análisis de datos desde documentos PDF utilizando Python y React.js.',
    subdesc:
    'Desarrollé una herramienta que automatiza la conversión de archivos PDF a Excel mediante Python. Utilicé la biblioteca PyPDF2 para extraer texto de los documentos y pandas para estructurar los datos en hojas de cálculo. Además, implementé una interfaz gráfica intuitiva con React.js para facilitar la interacción del usuario con la aplicación.',

    href: 'https://brinks-tau.vercel.app/extraccion',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/project-logo2.png',
    logoStyle: {
      backgroundColor: '#0E1F38',
      border: '0.2px solid #0E2D58',
      boxShadow: '0px 0px 60px 0px #2F67B64D',
    },
    spotlight: '/assets/spotlight2.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'JavaScript',
        path: '/assets/js.png',
      },
      {
        id: 4,
        name: 'Framer Motion',
        path: '/assets/framer.png',
      },
      {
        id: 5,
        name: 'Python',
        path: '/assets/python.png',
      }
    ],
  },
  //Proyecto RIPS
  {
    title: 'RIPS - Sistema para Empresas IPS',
    desc: 'Desarrollo de un sistema de gestión de consultorías médicas para IPS utilizando React.js y Express.js.',
    subdesc:
    'Desarrollé una herramienta para la gestión de consultorías médicas en IPS, que incluye el registro de pacientes y la generación automática de datos en formato JSON, facilitando así el proceso de facturación por parte de las IPS. La aplicación fue desarrollada utilizando React.js para la interfaz gráfica y Express.js en el backend.',


    href: 'https://demo-rips-akiraplays-projects.vercel.app/',
    texture: '/textures/project/project3.mp4',
    logo: '/assets/rips.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'JavaScript',
        path: '/assets/js.png',
      },
      {
        id: 4,
        name: 'Framer Motion',
        path: '/assets/framer.png',
      },
      {
        id: 5,
        name: 'Express.js',
        path: '/assets/Express.png',
      },
      {
        id: 6,
        name: 'Node.js',
        path: '/assets/Node.js.png',
      }
    ],
  },
  //Proyecto reserva hotel
  {
    title: 'Reserva Hotel',
    desc: 'Desarrollo de una plataforma de reservas hoteleras con React.js, Express.js y MySQL bajo arquitectura MVC.',
    subdesc:
    'Desarrollé una plataforma de reserva de hoteles utilizando React.js para el frontend, Express.js para el backend y MySQL como sistema de base de datos. La aplicación permite a los usuarios buscar hoteles, realizar reservas, gestionarlas y recibir notificaciones en tiempo real. Implementé una arquitectura MVC (Modelo-Vista-Controlador) para mantener una estructura clara y escalable en el desarrollo de la aplicación, asegurando una experiencia de usuario intuitiva y eficiente.',

    href: 'https://reservashotel.vercel.app/',
    texture: '/textures/project/project4.mp4',
    logo: '/assets/hotel.png',
    logoStyle: {
      backgroundColor: '#60f5a1',
      background:
        'linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)',
      border: '0.2px solid rgba(208, 213, 221, 1)',
      boxShadow: '0px 0px 60px 0px rgba(35, 131, 96, 0.3)',
    },
    spotlight: '/assets/spotlight3.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'JavaScript',
        path: '/assets/js.png',
      },
      {
        id: 4,
        name: 'Framer Motion',
        path: '/assets/framer.png',
      },
      {
        id: 5,
        name: 'Express.js',
        path: '/assets/Express.png',
      },
      {
        id: 6,
        name: 'Node.js',
        path: '/assets/Node.js.png',
      },
      {
        id: 7,
        name: 'MySQL',
        path: '/assets/MySQL.png',
      }
    ],
  },
  //Proyecto inumarket
  {
    title: 'Creación de una plataforma de comercio electrónico',
    desc: 'Desarrollo de una plataforma de comercio electrónico usando herramientas vanilla',
    subdesc:
      'Creación de una plataforma de comercio elctronico, para poder conectar a los campesinos y productores agricolas del departamento de Boyacá, con el objetivo de facilitar la venta de productos y servicios a los campesinos y productores agricolas.',
    href: 'https://inumarket.vercel.app/',
    texture: '/textures/project/project5.mp4',
    logo: '/assets/comercio.png',
    logoStyle: {
      backgroundColor: '#0E1F38',
      border: '0.2px solid #0E2D58',
      boxShadow: '0px 0px 60px 0px #2F67B64D',
    },
    spotlight: '/assets/spotlight4.png',
    tags: [
      {
        id: 1,
        name: 'Html',
        path: '/assets/html.png',
      },
      {
        id: 2,
        name: 'CSS',
        path: 'assets/css.png',
      },
      {
        id: 3,
        name: 'JavaScript',
        path: '/assets/js.png',
      },
      
    ],
  },

];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'Gobernación de Boyacá',
    pos: 'Web Developer - Analista de Datos',
    duration: '2025 - Presente',
    title:
    'Gestiono y mantengo los sistemas de información de la Secretaría de Desarrollo Empresarial, desarrollados en WordPress. Además, realizo análisis de datos utilizando Python y Power BI para apoyar la toma de decisiones estratégicas.',
    icon: '/assets/logo.png',
    animation: 'victory',
  },
  // {
  //   id: 2,
  //   name: 'Esfera VSA ',
  //   pos: 'Junior Web Developer',
  //   duration: '2025',
  //   title: "Realice mis procticas como Tecnologo en sofware en la empresa Esfera VSA, donde desarrollé una una pagina web para poder ofrecer los servicios de la empresa.",
  //   icon: '/assets/esfera-icon.png',
  //   animation: 'salute',
  // },
  {
    id: 3,
    name: 'Gobernación de Boyacá',
    pos: 'Web Developer',
    duration: 'Junio de 2024 - Diciembre de 2024',
    title: "Desarrollé un sistema para la recepción de denuncias escolares en colegios públicos de Boyacá, como parte de mi labor en la Secretaría de Control Interno. Utilicé React.js, Tailwind CSS, Node.js, Express.js, Three.js y Vite, con una base de datos MySQL alojada en AWS. Además, integré elementos 3D diseñados en Blender para ofrecer una experiencia más inmersiva y amigable para los usuarios. También realicé el análisis de datos de los expedientes de la Secretaría utilizando Power BI, con el objetivo de apoyar los procesos de control y mejora institucional.",
    icon: '/assets/logo.png',
    animation: 'clapping',
  },
  {
    id: 3,
    name: 'Gobernación de Boyacá',
    pos: 'auxiliar logistico -  gobernacion de boyaca',
    duration: '2021 - 2024',
    title: "Brindé acompañamiento a los Ingenieros de Sistemas de la Gobernación de Boyacá en la reparación de hardware y software de PCs. Además, presté servicio de carga de insumos de aseo y maquinaria, y participé activamente en tareas logísticas. Adquirí habilidades en gestión de inventarios, organización de almacenes y transporte de equipos de oficina.",
    icon: '/assets/logo.png',
    animation: 'clapping',
  },
  
];
