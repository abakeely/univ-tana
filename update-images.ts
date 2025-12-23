import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { news, events, formations } from './drizzle/schema.js';
import { eq } from 'drizzle-orm';

const connection = await mysql.createConnection(process.env.DATABASE_URL!);
const db = drizzle(connection);

async function updateImages() {
  console.log('🔄 Mise à jour des images...\n');

  try {
    // Mettre à jour les images des actualités
    const newsItems = await db.select().from(news);
    for (const item of newsItems) {
      const imageUrl = `https://images.unsplash.com/photo-${getRandomUnsplashId()}?w=800&h=600&fit=crop`;
      await db.update(news).set({ image: imageUrl }).where(eq(news.id, item.id));
      console.log(`✅ Actualité "${item.title}" - image mise à jour`);
    }

    // Mettre à jour les images des événements
    const eventItems = await db.select().from(events);
    for (const item of eventItems) {
      const imageUrl = `https://images.unsplash.com/photo-${getRandomUnsplashId()}?w=800&h=600&fit=crop`;
      await db.update(events).set({ image: imageUrl }).where(eq(events.id, item.id));
      console.log(`✅ Événement "${item.title}" - image mise à jour`);
    }

    // Mettre à jour les images des formations
    const formationItems = await db.select().from(formations);
    for (const item of formationItems) {
      const imageUrl = `https://images.unsplash.com/photo-${getRandomUnsplashId()}?w=800&h=600&fit=crop`;
      await db.update(formations).set({ image: imageUrl }).where(eq(formations.id, item.id));
      console.log(`✅ Formation "${item.title}" - image mise à jour`);
    }

    console.log('\n✅ Toutes les images ont été mises à jour avec succès !');
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour des images:', error);
  } finally {
    await connection.end();
  }
}

// IDs Unsplash pour images universitaires/académiques
function getRandomUnsplashId(): string {
  const ids = [
    '1523050854598-d4d0f1c0e1b5', // Campus universitaire
    '1541339907198-e08756dedf3f', // Bibliothèque
    '1523580494863-6f3031224c94', // Étudiants
    '1524178232363-5e0f5f5e5e5e', // Salle de classe
    '1562774053-701939374585', // Laboratoire
    '1517486808906-6ca8b3f04846', // Conférence
    '1523240795612-9a054b0db644', // Graduation
    '1519389950473-47ba0277781c', // Recherche
    '1503676260728-1c00da094a0b', // Science
    '1532619187608-e5375cab36aa', // Campus moderne
  ];
  return ids[Math.floor(Math.random() * ids.length)];
}

updateImages();
