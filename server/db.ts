import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// News queries
export async function getAllNews() {
  const db = await getDb();
  if (!db) return [];
  const { news } = await import("../drizzle/schema");
  const { desc } = await import("drizzle-orm");
  return db.select().from(news).where(eq(news.published, "published")).orderBy(desc(news.publishedAt));
}

export async function getNewsBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const { news } = await import("../drizzle/schema");
  const result = await db.select().from(news).where(eq(news.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Events queries
export async function getAllEvents() {
  const db = await getDb();
  if (!db) return [];
  const { events } = await import("../drizzle/schema");
  const { desc } = await import("drizzle-orm");
  return db.select().from(events).where(eq(events.published, "published")).orderBy(desc(events.startDate));
}

// Establishments queries
export async function getAllEstablishments() {
  const db = await getDb();
  if (!db) return [];
  const { establishments } = await import("../drizzle/schema");
  return db.select().from(establishments).where(eq(establishments.published, "published"));
}

export async function getEstablishmentBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const { establishments } = await import("../drizzle/schema");
  const result = await db.select().from(establishments).where(eq(establishments.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Formations queries  
export async function getAllFormations() {
  const db = await getDb();
  if (!db) return [];
  const { formations } = await import("../drizzle/schema");
  return db.select().from(formations).where(eq(formations.published, "published"));
}

export async function getFormationsByEstablishment(establishmentId: number) {
  const db = await getDb();
  if (!db) return [];
  const { formations } = await import("../drizzle/schema");
  return db.select().from(formations).where(eq(formations.establishmentId, establishmentId));
}

// ============ NEWS CRUD ============
export async function createNews(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { news } = await import("../drizzle/schema");
  const result = await db.insert(news).values(data);
  return { insertId: Number(result[0].insertId) };
}

export async function updateNews(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { news } = await import("../drizzle/schema");
  await db.update(news).set(data).where(eq(news.id, id));
  return { success: true };
}

export async function deleteNews(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { news } = await import("../drizzle/schema");
  await db.delete(news).where(eq(news.id, id));
  return { success: true };
}

// ============ EVENTS CRUD ============
export async function createEvent(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { events } = await import("../drizzle/schema");
  const result = await db.insert(events).values(data);
  return { insertId: Number(result[0].insertId) };
}

export async function updateEvent(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { events } = await import("../drizzle/schema");
  await db.update(events).set(data).where(eq(events.id, id));
  return { success: true };
}

export async function deleteEvent(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { events } = await import("../drizzle/schema");
  await db.delete(events).where(eq(events.id, id));
  return { success: true };
}

// ============ ESTABLISHMENTS CRUD ============
export async function createEstablishment(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { establishments } = await import("../drizzle/schema");
  const result = await db.insert(establishments).values(data);
  return { insertId: Number(result[0].insertId) };
}

export async function updateEstablishment(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { establishments } = await import("../drizzle/schema");
  await db.update(establishments).set(data).where(eq(establishments.id, id));
  return { success: true };
}

export async function deleteEstablishment(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { establishments } = await import("../drizzle/schema");
  await db.delete(establishments).where(eq(establishments.id, id));
  return { success: true };
}

// ============ FORMATIONS CRUD ============
export async function createFormation(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { formations } = await import("../drizzle/schema");
  const result = await db.insert(formations).values(data);
  return { insertId: Number(result[0].insertId) };
}

export async function updateFormation(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { formations } = await import("../drizzle/schema");
  await db.update(formations).set(data).where(eq(formations.id, id));
  return { success: true };
}

export async function deleteFormation(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { formations } = await import("../drizzle/schema");
  await db.delete(formations).where(eq(formations.id, id));
  return { success: true };
}


// ============ PARCOURS CRUD ============
export async function getFormationParcours(formationId: number) {
  const db = await getDb();
  if (!db) return [];
  const { parcours } = await import("../drizzle/schema");
  return db.select().from(parcours).where(eq(parcours.formationId, formationId)).orderBy(parcours.order);
}

export async function createParcours(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { parcours } = await import("../drizzle/schema");
  const result = await db.insert(parcours).values(data);
  return { insertId: Number(result[0].insertId) };
}

export async function updateParcours(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { parcours } = await import("../drizzle/schema");
  await db.update(parcours).set(data).where(eq(parcours.id, id));
  return { success: true };
}

export async function deleteParcours(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { parcours } = await import("../drizzle/schema");
  await db.delete(parcours).where(eq(parcours.id, id));
  return { success: true };
}

// ============ CONTENT BLOCKS CRUD ============
export async function getFormationBlocks(formationId: number) {
  const db = await getDb();
  if (!db) return [];
  const { contentBlocks } = await import("../drizzle/schema");
  return db.select().from(contentBlocks).where(eq(contentBlocks.formationId, formationId)).orderBy(contentBlocks.order);
}

export async function createContentBlock(data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { contentBlocks } = await import("../drizzle/schema");
  const result = await db.insert(contentBlocks).values(data);
  return { insertId: Number(result[0].insertId) };
}

export async function updateContentBlock(id: number, data: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { contentBlocks } = await import("../drizzle/schema");
  await db.update(contentBlocks).set(data).where(eq(contentBlocks.id, id));
  return { success: true };
}

export async function deleteContentBlock(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { contentBlocks } = await import("../drizzle/schema");
  await db.delete(contentBlocks).where(eq(contentBlocks.id, id));
  return { success: true };
}

export async function reorderContentBlocks(blocks: Array<{ id: number; order: number }>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { contentBlocks } = await import("../drizzle/schema");
  
  for (const block of blocks) {
    await db.update(contentBlocks).set({ order: block.order }).where(eq(contentBlocks.id, block.id));
  }
  
  return { success: true };
}
