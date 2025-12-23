import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import { 
  createNews, 
  updateNews, 
  deleteNews,
  createEvent,
  updateEvent,
  deleteEvent,
  createEstablishment,
  updateEstablishment,
  deleteEstablishment,
  createFormation,
  updateFormation,
  deleteFormation,
  getAllNews,
  getAllEvents,
  getAllEstablishments,
  getAllFormations
} from "../db";

// Middleware pour vérifier le rôle admin
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ 
      code: 'FORBIDDEN',
      message: 'Vous devez être administrateur pour accéder à cette ressource' 
    });
  }
  return next({ ctx });
});

export const adminRouter = router({
  // ============ NEWS CRUD ============
  news: router({
    getAll: adminProcedure.query(async () => {
      return await getAllNews();
    }),

    create: adminProcedure
      .input(z.object({
        title: z.string().min(1, "Le titre est requis"),
        slug: z.string().min(1, "Le slug est requis"),
        category: z.string().min(1, "La catégorie est requise"),
        excerpt: z.string().optional(),
        content: z.string().min(1, "Le contenu est requis"),
        image: z.string().optional(),
        published: z.enum(["draft", "published"]).default("draft"),
        publishedAt: z.date().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        return await createNews({
          ...input,
          authorId: ctx.user.id,
        });
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        slug: z.string().min(1).optional(),
        category: z.string().min(1).optional(),
        excerpt: z.string().optional(),
        content: z.string().min(1).optional(),
        image: z.string().optional(),
        published: z.enum(["draft", "published"]).optional(),
        publishedAt: z.date().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return await updateNews(id, data);
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await deleteNews(input.id);
      }),
  }),

  // ============ EVENTS CRUD ============
  events: router({
    getAll: adminProcedure.query(async () => {
      return await getAllEvents();
    }),

    create: adminProcedure
      .input(z.object({
        title: z.string().min(1, "Le titre est requis"),
        slug: z.string().min(1, "Le slug est requis"),
        description: z.string().optional(),
        location: z.string().optional(),
        image: z.string().optional(),
        startDate: z.date(),
        endDate: z.date().optional(),
        published: z.enum(["draft", "published"]).default("draft"),
      }))
      .mutation(async ({ input }) => {
        return await createEvent(input);
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        slug: z.string().min(1).optional(),
        description: z.string().optional(),
        location: z.string().optional(),
        image: z.string().optional(),
        startDate: z.date().optional(),
        endDate: z.date().optional(),
        published: z.enum(["draft", "published"]).optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return await updateEvent(id, data);
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await deleteEvent(input.id);
      }),
  }),

  // ============ ESTABLISHMENTS CRUD ============
  establishments: router({
    getAll: adminProcedure.query(async () => {
      return await getAllEstablishments();
    }),

    create: adminProcedure
      .input(z.object({
        name: z.string().min(1, "Le nom est requis"),
        slug: z.string().min(1, "Le slug est requis"),
        shortName: z.string().optional(),
        type: z.enum(["faculty", "school"]),
        description: z.string().optional(),
        image: z.string().optional(),
        address: z.string().optional(),
        phone: z.string().optional(),
        email: z.string().email().optional(),
        website: z.string().url().optional(),
        published: z.enum(["draft", "published"]).default("draft"),
      }))
      .mutation(async ({ input }) => {
        return await createEstablishment(input);
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().min(1).optional(),
        slug: z.string().min(1).optional(),
        shortName: z.string().optional(),
        type: z.enum(["faculty", "school"]).optional(),
        description: z.string().optional(),
        image: z.string().optional(),
        address: z.string().optional(),
        phone: z.string().optional(),
        email: z.string().email().optional(),
        website: z.string().url().optional(),
        published: z.enum(["draft", "published"]).optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return await updateEstablishment(id, data);
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await deleteEstablishment(input.id);
      }),
  }),

  // ============ FORMATIONS CRUD ============
  formations: router({
    getAll: adminProcedure.query(async () => {
      return await getAllFormations();
    }),

    create: adminProcedure
      .input(z.object({
        title: z.string().min(1, "Le titre est requis"),
        slug: z.string().min(1, "Le slug est requis"),
        degree: z.string().min(1, "Le diplôme est requis"),
        duration: z.string().optional(),
        description: z.string().optional(),
        objectives: z.string().optional(),
        careers: z.string().optional(),
        establishmentId: z.number().optional(),
        published: z.enum(["draft", "published"]).default("draft"),
      }))
      .mutation(async ({ input }) => {
        return await createFormation(input);
      }),

    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().min(1).optional(),
        slug: z.string().min(1).optional(),
        degree: z.string().min(1).optional(),
        duration: z.string().optional(),
        description: z.string().optional(),
        objectives: z.string().optional(),
        careers: z.string().optional(),
        establishmentId: z.number().optional(),
        published: z.enum(["draft", "published"]).optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return await updateFormation(id, data);
      }),

    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await deleteFormation(input.id);
      }),
  }),
});
