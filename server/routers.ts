import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { saveContactMessage, getAllBranches, getProductsByBranchWithGeneral } from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    submitMessage: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required"),
          email: z.string().email("Invalid email"),
          phone: z.string().optional(),
          subject: z.string().min(1, "Subject is required"),
          message: z.string().min(1, "Message is required"),
        })
      )
      .mutation(async ({ input }) => {
        try {
          // Save to database
          await saveContactMessage({
            name: input.name,
            email: input.email,
            phone: input.phone || null,
            subject: input.subject,
            message: input.message,
          });

          // Notify owner
          await notifyOwner({
            title: "New Contact Form Submission",
            content: `New message from ${input.name} (${input.email}):\n\nSubject: ${input.subject}\n\nMessage: ${input.message}`,
          });

          return {
            success: true,
            message: "Your message has been sent successfully!",
          };
        } catch (error) {
          console.error("[Contact] Failed to submit message:", error);
          throw new Error("Failed to submit message. Please try again later.");
        }
      }),
  }),

  menu: router({
    getBranches: publicProcedure.query(async () => {
      const branches = await getAllBranches();
      return branches;
    }),

    getProductsByBranch: publicProcedure
      .input(z.object({ branchId: z.number() }))
      .query(async ({ input }) => {
        const products = await getProductsByBranchWithGeneral(input.branchId);
        return products;
      }),
  }),
});

export type AppRouter = typeof appRouter;
