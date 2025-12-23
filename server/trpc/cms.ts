import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { getAllNews, getNewsBySlug, getAllEvents, getAllEstablishments, getEstablishmentBySlug, getAllFormations, getFormationsByEstablishment, getFormationBlocks } from "../db";

export const cmsRouter = router({
  // News endpoints
  getAllNews: publicProcedure.query(async () => {
    return await getAllNews();
  }),

  getNewsBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      return await getNewsBySlug(input.slug);
    }),

  // Events endpoints
  getAllEvents: publicProcedure.query(async () => {
    return await getAllEvents();
  }),

  // Establishments endpoints
  getAllEstablishments: publicProcedure.query(async () => {
    return await getAllEstablishments();
  }),

  getEstablishmentBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      return await getEstablishmentBySlug(input.slug);
    }),

  // Formations endpoints
  getAllFormations: publicProcedure.query(async () => {
    return await getAllFormations();
  }),

  getFormationsByEstablishment: publicProcedure
    .input(z.object({ establishmentId: z.number() }))
    .query(async ({ input }) => {
      return await getFormationsByEstablishment(input.establishmentId);
    }),

  // Content blocks endpoints
  getFormationBlocks: publicProcedure
    .input(z.object({ formationId: z.number() }))
    .query(async ({ input }) => {
      return await getFormationBlocks(input.formationId);
    }),
});
