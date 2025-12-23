import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { storagePut } from "../storage";

export const uploadRouter = router({
  // Upload une image et retourne l'URL
  image: protectedProcedure
    .input(
      z.object({
        fileName: z.string(),
        fileData: z.string(), // Base64 encoded
        contentType: z.string(),
      })
    )
    .mutation(async ({ input }: { input: { fileName: string; fileData: string; contentType: string } }) => {
      // Décoder le base64
      const buffer = Buffer.from(input.fileData, "base64");
      
      // Générer un nom de fichier unique
      const timestamp = Date.now();
      const extension = input.fileName.split(".").pop() || "jpg";
      const uniqueFileName = `images/${timestamp}-${Math.random().toString(36).substring(7)}.${extension}`;
      
      // Upload vers S3
      const result = await storagePut(uniqueFileName, buffer, input.contentType);
      
      return {
        url: result.url,
        key: result.key,
      };
    }),
});
