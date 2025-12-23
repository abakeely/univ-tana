import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './drizzle/schema.js';

// Configuration de la connexion
const connection = await mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'univ_antananarivo',
});

const db = drizzle(connection, { schema, mode: 'default' });

console.log('🌱 Début du peuplement de la base de données...\n');

// Actualités
const newsData = [
  {
    title: "Remise de certificats au King Sejong Institute : 142 étudiants récompensés",
    slug: "remise-certificats-king-sejong-institute",
    excerpt: "Le King Sejong Institute de l'Université d'Antananarivo a célébré la réussite de ses étudiants lors d'une cérémonie officielle.",
    content: "142 apprenants ont reçu leur certificat de langue coréenne, marquant une étape importante dans la coopération culturelle entre Madagascar et la Corée du Sud. Cette cérémonie témoigne de l'engagement de l'université dans la promotion des langues et cultures étrangères.",
    image: "/images/building1.jpg",
    author: "Service Communication",
    category: "Vie Universitaire",
    tags: "Coopération,Langues,Étudiants",
    published: "published",
    publishedAt: new Date('2024-12-17'),
  },
  {
    title: "Célébration de la Promotion RENALA de l'ESSA & Clôture du Salon de l'Agronomie",
    slug: "celebration-promotion-renala-essa",
    excerpt: "L'École Supérieure des Sciences Agronomiques a vécu un moment fort avec la sortie de la promotion RENALA.",
    content: "Une double célébration mettant à l'honneur l'excellence académique et l'innovation dans le domaine de l'agronomie. Le Salon de l'Agronomie 2025 a permis aux étudiants de présenter leurs projets de recherche et d'échanger avec des professionnels du secteur.",
    image: "/images/building2.jpg",
    author: "ESSA",
    category: "Événement",
    tags: "Agronomie,Diplomation,Salon",
    published: "published",
    publishedAt: new Date('2024-12-15'),
  },
  {
    title: "Modernisation du laboratoire de japonais : Un don de 66 715 EUR",
    slug: "modernisation-laboratoire-japonais",
    excerpt: "Grâce à un financement signé en février, le centre d'apprentissage du japonais bénéficie d'une rénovation majeure.",
    content: "Les nouveaux équipements technologiques permettront d'améliorer considérablement l'expérience d'apprentissage des étudiants. Cette initiative s'inscrit dans le cadre de la coopération bilatérale entre Madagascar et le Japon.",
    image: "/images/building1.jpg",
    author: "Relations Internationales",
    category: "Coopération",
    tags: "Japon,Infrastructures,Don",
    published: "published",
    publishedAt: new Date('2024-12-05'),
  },
  {
    title: "Colloque scientifique 2025 de l'ED GRND : Solutions environnementales",
    slug: "colloque-scientifique-ed-grnd",
    excerpt: "L'École Doctorale Gestion des Ressources Naturelles et Développement a tenu son colloque annuel.",
    content: "La gestion durable des ressources a été placée au cœur des débats scientifiques. Les chercheurs ont proposé des solutions concrètes aux défis climatiques auxquels Madagascar fait face.",
    image: "/images/building2.jpg",
    author: "École Doctorale",
    category: "Recherche",
    tags: "Environnement,Science,Colloque",
    published: "published",
    publishedAt: new Date('2024-11-28'),
  },
  {
    title: "Concours d'entrée 2025-2026 : Nouveau calendrier publié",
    slug: "concours-entree-2025-2026",
    excerpt: "L'Université d'Antananarivo informe les futurs bacheliers que le calendrier des concours d'entrée est disponible.",
    content: "Les préinscriptions pour l'année universitaire 2025–2026 sont ouvertes. Consultez les dates clés par faculté sur le site web de l'université. Les épreuves se dérouleront entre mars et avril 2025.",
    image: "/images/building1.jpg",
    author: "Scolarité",
    category: "Scolarité",
    tags: "Concours,Inscription,Nouveaux étudiants",
    published: "published",
    publishedAt: new Date('2024-10-28'),
  },
  {
    title: "DevFest Antananarivo 2025 : L'innovation technologique au rendez-vous",
    slug: "devfest-antananarivo-2025",
    excerpt: "Deux jours intenses de conférences et d'ateliers techniques avec le Google Developer Group Antananarivo.",
    content: "Les étudiants ont pu découvrir les dernières opportunités dans le domaine du développement logiciel et de l'intelligence artificielle. Plus de 500 participants ont assisté à cet événement majeur.",
    image: "/images/building2.jpg",
    author: "Partenariat",
    category: "Événement",
    tags: "Tech,Google,Innovation",
    published: "published",
    publishedAt: new Date('2024-12-06'),
  },
];

console.log('📰 Insertion des actualités...');
for (const news of newsData) {
  await connection.execute(
    `INSERT INTO news (title, slug, excerpt, content, image, author, category, tags, published, publishedAt, createdAt, updatedAt) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
    [news.title, news.slug, news.excerpt, news.content, news.image, news.author, news.category, news.tags, news.published, news.publishedAt]
  );
}
console.log(`✅ ${newsData.length} actualités insérées\n`);

// Événements
const eventsData = [
  {
    title: "Journée Portes Ouvertes 2025",
    slug: "journee-portes-ouvertes-2025",
    description: "Découvrez les formations et les infrastructures de l'Université d'Antananarivo lors de notre journée portes ouvertes annuelle.",
    image: "/images/building1.jpg",
    startDate: new Date('2025-02-15T08:00:00'),
    endDate: new Date('2025-02-15T17:00:00'),
    location: "Campus Universitaire d'Ankatso",
    category: "Événement",
    tags: "Orientation,Formations,Campus",
    published: "published",
    publishedAt: new Date(),
  },
  {
    title: "Conférence Internationale sur le Changement Climatique",
    slug: "conference-changement-climatique",
    description: "Conférence réunissant des experts internationaux pour discuter des enjeux climatiques et des solutions durables pour Madagascar.",
    image: "/images/building2.jpg",
    startDate: new Date('2025-03-20T09:00:00'),
    endDate: new Date('2025-03-22T18:00:00'),
    location: "Amphithéâtre Principal",
    category: "Recherche",
    tags: "Environnement,Climat,International",
    published: "published",
    publishedAt: new Date(),
  },
  {
    title: "Salon de l'Emploi et des Stages 2025",
    slug: "salon-emploi-stages-2025",
    description: "Rencontrez les recruteurs et découvrez les opportunités de stages et d'emplois proposées par les entreprises partenaires.",
    image: "/images/building1.jpg",
    startDate: new Date('2025-04-10T08:30:00'),
    endDate: new Date('2025-04-11T17:00:00'),
    location: "Hall d'Exposition",
    category: "Carrière",
    tags: "Emploi,Stages,Entreprises",
    published: "published",
    publishedAt: new Date(),
  },
  {
    title: "Festival des Arts et de la Culture",
    slug: "festival-arts-culture",
    description: "Célébration de la diversité culturelle avec des spectacles, expositions et ateliers animés par les étudiants.",
    image: "/images/building2.jpg",
    startDate: new Date('2025-05-05T14:00:00'),
    endDate: new Date('2025-05-07T20:00:00'),
    location: "Esplanade du Campus",
    category: "Culture",
    tags: "Arts,Culture,Spectacles",
    published: "published",
    publishedAt: new Date(),
  },
  {
    title: "Soutenance de Thèses de Doctorat - Session de Juin",
    slug: "soutenance-theses-juin",
    description: "Session publique de soutenance de thèses de doctorat dans diverses disciplines scientifiques.",
    image: "/images/building1.jpg",
    startDate: new Date('2025-06-15T08:00:00'),
    endDate: new Date('2025-06-20T18:00:00'),
    location: "Salles de Conférence",
    category: "Recherche",
    tags: "Doctorat,Recherche,Soutenance",
    published: "published",
    publishedAt: new Date(),
  },
];

console.log('📅 Insertion des événements...');
for (const event of eventsData) {
  await connection.execute(
    `INSERT INTO events (title, slug, description, image, startDate, endDate, location, category, tags, published, publishedAt, createdAt, updatedAt) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
    [event.title, event.slug, event.description, event.image, event.startDate, event.endDate, event.location, event.category, event.tags, event.published, event.publishedAt]
  );
}
console.log(`✅ ${eventsData.length} événements insérés\n`);

// Formations
const formationsData = [
  {
    title: "Mention Informatique et Technologie",
    slug: "mention-informatique-technologie",
    description: "Formation d'excellence en informatique couvrant le développement logiciel, les systèmes d'information, l'intelligence artificielle et les nouvelles technologies.",
    degree: "Licence et Master",
    duration: "3 ans (Licence) + 2 ans (Master)",
    objectives: "Former des informaticiens polyvalents capables de concevoir, développer et maintenir des systèmes informatiques complexes. Maîtriser les technologies émergentes et les méthodologies de développement modernes.",
    careers: "Développeur logiciel, Ingénieur systèmes, Data scientist, Chef de projet IT, Consultant en transformation digitale, Architecte logiciel",
    image: "/images/building1.jpg",
    responsibleName: "ANDRIAMAROZAKANIAINA Tahiry",
    responsibleEmail: "tahiry.andriamarozakaniaina@univ-antananarivo.mg",
    responsiblePhone: "234 72 418 26",
    websiteUrl: "http://mit.univ-antananarivo.mg",
    sectors: "Informatique, Statistiques, NTIC",
    published: "published",
    publishedAt: new Date(),
  },
  {
    title: "Faculté de Droit et des Sciences Politiques",
    slug: "faculte-droit-sciences-politiques",
    description: "Formation juridique complète préparant aux métiers du droit privé, du droit public, des sciences politiques et des relations internationales.",
    degree: "Licence et Master",
    duration: "3 ans (Licence) + 2 ans (Master)",
    objectives: "Former des juristes compétents, intègres et conscients des enjeux sociétaux, capables de répondre aux besoins juridiques et politiques du pays.",
    careers: "Avocat, Magistrat, Juriste d'entreprise, Conseiller juridique, Diplomate, Analyste politique, Consultant en gouvernance",
    image: "/images/building2.jpg",
    responsibleName: "Pr. Rakotoarisoa Jean",
    responsibleEmail: "jean.rakotoarisoa@univ-antananarivo.mg",
    responsiblePhone: "234 72 123 45",
    websiteUrl: "http://fdsp.univ-antananarivo.mg",
    sectors: "Droit, Justice, Administration publique, Relations internationales",
    published: "published",
    publishedAt: new Date(),
  },
  {
    title: "Faculté des Sciences",
    slug: "faculte-sciences",
    description: "Formation scientifique pluridisciplinaire en mathématiques, physique, chimie, biologie et sciences de la terre.",
    degree: "Licence, Master et Doctorat",
    duration: "3 ans (Licence) + 2 ans (Master) + 3 ans (Doctorat)",
    objectives: "Promouvoir la recherche scientifique et l'innovation technologique pour le développement durable. Former des scientifiques capables de repousser les frontières de la connaissance.",
    careers: "Chercheur, Enseignant-chercheur, Ingénieur R&D, Analyste de laboratoire, Consultant scientifique, Expert environnemental",
    image: "/images/building1.jpg",
    responsibleName: "Pr. Randrianarivelo Hery",
    responsibleEmail: "hery.randrianarivelo@univ-antananarivo.mg",
    responsiblePhone: "234 72 234 56",
    websiteUrl: "http://sciences.univ-antananarivo.mg",
    sectors: "Sciences fondamentales, Recherche, Innovation, Environnement",
    published: "published",
    publishedAt: new Date(),
  },
  {
    title: "École Supérieure des Sciences Agronomiques (ESSA)",
    slug: "ecole-superieure-sciences-agronomiques",
    description: "Formation d'ingénieurs agronomes spécialisés dans l'agriculture durable, l'élevage, la gestion des ressources naturelles et l'agroalimentaire.",
    degree: "Ingénieur Agronome",
    duration: "5 ans",
    objectives: "Former des ingénieurs agronomes capables de contribuer au développement agricole durable de Madagascar et de répondre aux défis de la sécurité alimentaire.",
    careers: "Ingénieur agronome, Responsable de production agricole, Consultant en développement rural, Chercheur en agronomie, Expert en agroalimentaire",
    image: "/images/building2.jpg",
    responsibleName: "Dr. Rasolofo Marie",
    responsibleEmail: "marie.rasolofo@essa.mg",
    responsiblePhone: "234 72 345 67",
    websiteUrl: "http://essa.univ-antananarivo.mg",
    sectors: "Agriculture, Élevage, Agroalimentaire, Développement rural",
    published: "published",
    publishedAt: new Date(),
  },
  {
    title: "Faculté de Médecine",
    slug: "faculte-medecine",
    description: "Formation médicale complète préparant aux professions de santé : médecine générale, spécialités médicales, chirurgie et santé publique.",
    degree: "Doctorat en Médecine",
    duration: "7 ans",
    objectives: "Former des médecins compétents, éthiques et dévoués au service de la santé publique. Promouvoir la recherche médicale et l'amélioration des soins de santé à Madagascar.",
    careers: "Médecin généraliste, Médecin spécialiste, Chirurgien, Chercheur en santé publique, Responsable de programme de santé",
    image: "/images/building1.jpg",
    responsibleName: "Pr. Rakotonirina Paul",
    responsibleEmail: "paul.rakotonirina@medecine.mg",
    responsiblePhone: "234 72 456 78",
    websiteUrl: "http://medecine.univ-antananarivo.mg",
    sectors: "Santé, Médecine, Recherche médicale, Santé publique",
    published: "published",
    publishedAt: new Date(),
  },
];

console.log('🎓 Insertion des formations...');
for (const formation of formationsData) {
  await connection.execute(
    `INSERT INTO formations (title, slug, description, degree, duration, objectives, careers, image, responsibleName, responsibleEmail, responsiblePhone, websiteUrl, sectors, published, publishedAt, createdAt, updatedAt) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
    [formation.title, formation.slug, formation.description, formation.degree, formation.duration, formation.objectives, formation.careers, formation.image, formation.responsibleName, formation.responsibleEmail, formation.responsiblePhone, formation.websiteUrl, formation.sectors, formation.published, formation.publishedAt]
  );
}
console.log(`✅ ${formationsData.length} formations insérées\n`);

await connection.end();
console.log('🎉 Peuplement terminé avec succès !');
