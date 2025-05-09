export const navLinks = [
  { id: 'home', href: '#home', nameKey: 'nav.home' },
  { id: 'about', href: '#about', nameKey: 'nav.about' },
  { id: 'projects', href: '#Projects', nameKey: 'nav.projects' },
  { id: 'contact', href: '#contact', nameKey: 'nav.contact' }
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
    titleKey: 'projects.pascasio.title',
    descKey: 'projects.pascasio.desc',
    subdescKey: 'projects.pascasio.subdesc',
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
    titleKey: 'projects.brinks.title',
    descKey: 'projects.brinks.desc',
    subdescKey: 'projects.brinks.subdesc',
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
    titleKey: 'projects.rips.title',
    descKey: 'projects.rips.desc',
    subdescKey: 'projects.rips.subdesc',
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
    titleKey: 'projects.hotel.title',
    descKey: 'projects.hotel.desc',
    subdescKey: 'projects.hotel.subdesc',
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
  //proyecto RedAvantra
  {
    titleKey: 'projects.redavantra.title',
    descKey: 'projects.redavantra.desc',
    subdescKey: 'projects.redavantra.subdesc',
    href: 'https://redavantra.vercel.app/',
    texture: '/textures/project/project6.mp4',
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
    ],
  },
  //Proyecto inumarket
  {
    titleKey: 'projects.inumarket.title',
    descKey: 'projects.inumarket.desc',
    subdescKey: 'projects.inumarket.subdesc',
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
    nameKey: 'experience.job1.name',
    posKey: 'experience.job1.position',
    durationKey: 'experience.job1.duration',
    titleKey: 'experience.job1.description',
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
    nameKey: 'experience.job2.name',
    posKey: 'experience.job2.position',
    durationKey: 'experience.job2.duration',
    titleKey: 'experience.job2.description',
    icon: '/assets/logo.png',
    animation: 'clapping',
  },
  {
    id: 3,
    nameKey: 'experience.job3.name',
    posKey: 'experience.job3.position',
    durationKey: 'experience.job3.duration',
    titleKey: 'experience.job3.description',
    icon: '/assets/logo.png',
    animation: 'clapping',
  },
  
];
