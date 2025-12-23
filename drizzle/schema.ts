import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// News/Blog Articles
export const news = mysqlTable("news", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  category: varchar("category", { length: 100 }).notNull(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  image: varchar("image", { length: 500 }),
  published: mysqlEnum("published", ["draft", "published"]).default("draft").notNull(),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  authorId: int("authorId").references(() => users.id),
});

export type News = typeof news.$inferSelect;
export type InsertNews = typeof news.$inferInsert;

// Events
export const events = mysqlTable("events", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),
  location: varchar("location", { length: 255 }),
  image: varchar("image", { length: 500 }),
  startDate: timestamp("startDate").notNull(),
  endDate: timestamp("endDate"),
  published: mysqlEnum("published", ["draft", "published"]).default("draft").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Event = typeof events.$inferSelect;
export type InsertEvent = typeof events.$inferInsert;

// Establishments (Facultés/Écoles)
export const establishments = mysqlTable("establishments", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  shortName: varchar("shortName", { length: 50 }),
  type: mysqlEnum("type", ["faculty", "school"]).notNull(),
  description: text("description"),
  image: varchar("image", { length: 500 }),
  address: text("address"),
  phone: varchar("phone", { length: 50 }),
  email: varchar("email", { length: 255 }),
  website: varchar("website", { length: 255 }),
  published: mysqlEnum("published", ["draft", "published"]).default("draft").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Establishment = typeof establishments.$inferSelect;
export type InsertEstablishment = typeof establishments.$inferInsert;

// Formations (Programmes académiques / Mentions)
export const formations = mysqlTable("formations", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(), // Nom de la mention
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  degree: varchar("degree", { length: 100 }).notNull(), // Licence, Master, Doctorat
  duration: varchar("duration", { length: 255 }), // "3 ans", "2 ans"
  description: text("description"),
  objectives: text("objectives"),
  careers: text("careers"),
  
  // Nouveaux champs pour informations complètes
  image: varchar("image", { length: 500 }),
  websiteUrl: varchar("websiteUrl", { length: 255 }), // URL du site du laboratoire
  responsibleName: varchar("responsibleName", { length: 255 }), // Nom du responsable
  responsibleEmail: varchar("responsibleEmail", { length: 255 }), // Email du responsable
  responsiblePhone: varchar("responsiblePhone", { length: 50 }), // Téléphone du responsable
  sectors: text("sectors"), // Secteurs d'application (JSON array ou texte séparé par virgules)
  
  establishmentId: int("establishmentId").references(() => establishments.id),
  published: mysqlEnum("published", ["draft", "published"]).default("draft").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Formation = typeof formations.$inferSelect;
export type InsertFormation = typeof formations.$inferInsert;

// Parcours (liés aux formations)
export const parcours = mysqlTable("parcours", {
  id: int("id").autoincrement().primaryKey(),
  formationId: int("formationId").references(() => formations.id).notNull(),
  name: varchar("name", { length: 255 }).notNull(), // Nom du parcours
  level: varchar("level", { length: 100 }).notNull(), // Niveau (L1, L2, L3, M1, M2, etc.)
  responsibleName: varchar("responsibleName", { length: 255 }), // Responsable du parcours
  responsibleEmail: varchar("responsibleEmail", { length: 255 }),
  responsiblePhone: varchar("responsiblePhone", { length: 50 }),
  description: text("description"),
  order: int("order").default(0).notNull(), // Ordre d'affichage
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Parcours = typeof parcours.$inferSelect;
export type InsertParcours = typeof parcours.$inferInsert;
// Content Blocks (système de gestion de contenu dynamique type Gutenberg)
export const contentBlocks = mysqlTable("content_blocks", {
  id: int("id").autoincrement().primaryKey(),
  formationId: int("formationId").references(() => formations.id).notNull(),
  type: varchar("type", { length: 50 }).notNull(), // paragraph, heading, image, video, quote, list, code, etc.
  content: text("content"), // Contenu principal (texte, URL, code, etc.)
  metadata: text("metadata"), // JSON pour données supplémentaires (niveau de heading, style de liste, etc.)
  order: int("order").default(0).notNull(), // Ordre d'affichage
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ContentBlock = typeof contentBlocks.$inferSelect;
export type InsertContentBlock = typeof contentBlocks.$inferInsert;
