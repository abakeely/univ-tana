import { z } from "zod";
import { router, protectedProcedure } from "../_core/trpc";
import {
  getFormationBlocks,
  createContentBlock,
  updateContentBlock,
  deleteContentBlock,
  reorderContentBlocks,
} from "../db";

export const contentBlocksRouter = router({
  // Récupérer tous les blocs d'une formation
  getByFormation: protectedProcedure
    .input(z.object({ formationId: z.number() }))
    .query(async ({ input }) => {
      return await getFormationBlocks(input.formationId);
    }),

  // Créer un nouveau bloc
  create: protectedProcedure
    .input(
      z.object({
        formationId: z.number(),
        type: z.string(),
        content: z.string().optional(),
        metadata: z.string().optional(),
        order: z.number().default(0),
      })
    )
    .mutation(async ({ input }) => {
      return await createContentBlock(input);
    }),

  // Mettre à jour un bloc
  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        type: z.string().optional(),
        content: z.string().optional(),
        metadata: z.string().optional(),
        order: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      return await updateContentBlock(id, data);
    }),

  // Supprimer un bloc
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      return await deleteContentBlock(input.id);
    }),

  // Réorganiser les blocs
  reorder: protectedProcedure
    .input(
      z.object({
        blocks: z.array(
          z.object({
            id: z.number(),
            order: z.number(),
          })
        ),
      })
    )
    .mutation(async ({ input }) => {
      return await reorderContentBlocks(input.blocks);
    }),
});
