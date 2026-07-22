const fs = require('fs');

let postsData = fs.readFileSync('src/data/blog-posts.ts', 'utf-8');

postsData = postsData.replace(
  "title: 'Samsung App TV: Explora y Domina el Ecosistema de Aplicaciones'",
  "title: 'Samsung App TV: Descarga las Mejores Apps'"
);

postsData = postsData.replace(
  "# Samsung App TV: Explora y Domina el Ecosistema de Aplicaciones",
  "# Samsung App TV: Descarga las Mejores Apps"
);

postsData = postsData.replace(
  "title: 'Screen Mirroring Samsung TV: Proyecta tu Pantalla Fácilmente'",
  "title: 'Screen Mirroring Samsung TV: Guía Fácil'"
);

postsData = postsData.replace(
  "# Screen Mirroring Samsung TV: Proyecta tu Pantalla Fácilmente",
  "# Screen Mirroring Samsung TV: Guía Fácil"
);

postsData = postsData.replace(
  "title: 'TV Remote Control Samsung: Guía Definitiva y Solución de Problemas'",
  "title: 'TV Remote Control Samsung: Guía y Arreglo'"
);

postsData = postsData.replace(
  "# TV Remote Control Samsung: Guía Definitiva y Solución de Problemas",
  "# TV Remote Control Samsung: Guía y Arreglo"
);

fs.writeFileSync('src/data/blog-posts.ts', postsData, 'utf-8');
console.log("Titles updated!");
