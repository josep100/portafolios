
export const projects = [
    {
        id:1,
        link: "",
        img: "/images/portafolio.png",
        title: "Portafolios",
        gitHub: "https://github.com/josep100/portafolios",
        category: "personal",
        description: "Mi portafolio es un reflejo digital de mi crecimiento, mis habilidades y mi experiencia en el ámbito del desarrollo FrontEnd. Esta plataforma, creada meticulosamente con HTML, JavaScript, Nextjs y Tailwind, ofrece una visión integral de los proyectos que he llevado a cabo.",
        technology: ["Next.js","tailwind", "typescript"]
    },
    {
        id:2,
        link: "https://nextjs-invoice-panel.vercel.app/",
        img: "/images/panel.png",
        title: "Panel de Facturas y clientes",
        gitHub: "https://github.com/josep100/nextjs-panel",
        category: "personal",
        description: "App con ejemplo práctico de un dashboard interactivo construido con Next.js 13 utilizando la nueva API de rutas (App Router). Aplicación desarrollada a través de un curso donde aprendes a construir interfaces dinámicas y eficientes mediante el uso de características modernas de Next.js." ,
        account: [{id: 1, user: "user@nextmail.com", pass: "123456"}],
        technology: ["Next.js","tailwind", "typescript"]
    },
    {
        id:3,
        link: "https://sprint-7-context-react-query.vercel.app/",
        img: "/images/appMovies.png",
        title: "Explorador de películas",
        gitHub: "https://github.com/josep100/Sprint-7.-Context_React_Query.git",
        category: "personal",
        description: "Aplicación web de películas que utiliza la API de TMDB para mostrar un catálogo de películas, consultar sus detalles y descubrir los actores que participan en ellas. Incorpora autenticación de usuarios mediante Firebase Authentication, con funcionalidades de registro e inicio de sesión." ,
        account: [{id: 1, user: "demo19261@hotmail.com", pass: "123456Ab_"}],
        technology: ["react","tailwind", "typescript", "vite"]
    },
    {
        id:4,
        link: "https://sprint6-aprofundir-en-react.vercel.app/",
        img: "/images/budgetCalculator.png",
        title: "Calculadora de presupuestos",
        gitHub: "https://github.com/josep100/Sprint6._Aprofundir_en_React.git",
        category: "personal",
        description: "Aplicación web que permite calcular presupuestos para servicios de desarrollo web, SEO y publicidad. Los usuarios pueden seleccionar los servicios que necesitan, personalizar opciones como el número de páginas e idiomas de una web y consultar el precio total automáticamente. También pueden guardar sus presupuestos para consultarlos posteriormente.",
        technology: ["react","tailwind", "typescript", "vite"]
    },
    {
        id:5,
        link: "https://sprint-5-gallery-react.vercel.app/",
        img: "/images/galleryImages.png",
        title: "Galerias de imágenes",
        gitHub: "https://github.com/josep100/sprint_5_gallery_react.git",
        category: "personal",
        description: "Aplicación web que permite visualizar, seleccionar y organizar una colección de imágenes. Los usuarios pueden arrastrar y soltar las imágenes para colocarlas donde quieran dentro de la galería, además de seleccionar aquellas que desean eliminar",
        technology: ["react","tailwind", "typescript", "vite"]
    },
    {
        id:6,
        link: "https://wiki.stg.itacademy.dev/",
        img: "/images/AcademyWiki.png",
        title: "IT Academy Wiki",
        category: "collaborative",
        description: "Plataforma web colaborativa orientada al aprendizaje y la práctica de programación mediante retos (Katas). Permite iniciar sesión, crear retos personalizados indicando el lenguaje de programación, descripción, fragmento de código, nivel de dificultad y etiquetas temáticas. Incluye un apartado de clasificación (Leaderboards) para consultar las posiciones, niveles, lenguajes y puntos de los usuarios.",
        technology: ["vue","css", "typescript", "node-js", "vite"]
    },
];