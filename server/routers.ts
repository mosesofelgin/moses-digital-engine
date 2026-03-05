import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { insertContact, getAllContacts } from "./db";
import { notifyOwner } from "./_core/notification";
import { z } from "zod";

const OWNER_EMAIL = "wtgexodus@gmail.com";

export const appRouter = router({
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
    /**
     * Public procedure — anyone can submit a contact form.
     * Stores in DB, sends owner notification, and sends email.
     */
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required").max(255),
          email: z.string().email("Valid email is required").max(320),
          category: z.enum(["music", "ai-strategy", "education"]),
          message: z.string().min(1, "Message is required").max(5000),
          organization: z.string().max(255).optional(),
        })
      )
      .mutation(async ({ input }) => {
        // 1. Store in database
        const contact = await insertContact({
          name: input.name,
          email: input.email,
          category: input.category,
          message: input.message,
          organization: input.organization ?? null,
        });

        // 2. Build notification content
        const categoryLabels: Record<string, string> = {
          "music": "Music Booking",
          "ai-strategy": "AI Strategy Consulting",
          "education": "Education Lab",
        };
        const categoryLabel = categoryLabels[input.category] || input.category;

        const notificationContent = [
          `**New Contact Submission — ${categoryLabel}**`,
          ``,
          `**Name:** ${input.name}`,
          `**Email:** ${input.email}`,
          `**Category:** ${categoryLabel}`,
          input.organization ? `**Organization:** ${input.organization}` : null,
          ``,
          `**Message:**`,
          input.message,
          ``,
          `---`,
          `Forward to: ${OWNER_EMAIL}`,
          `Submitted: ${new Date().toISOString()}`,
        ]
          .filter(Boolean)
          .join("\n");

        // 3. Notify owner via Manus notification system
        try {
          await notifyOwner({
            title: `New ${categoryLabel} Inquiry from ${input.name}`,
            content: notificationContent,
          });
        } catch (err) {
          console.warn("[Contact] Owner notification failed:", err);
        }

        // 4. Send email notification via Manus built-in email
        try {
          const { ENV } = await import("./_core/env");
          if (ENV.forgeApiUrl && ENV.forgeApiKey) {
            const emailEndpoint = ENV.forgeApiUrl.endsWith("/")
              ? `${ENV.forgeApiUrl}webdevtoken.v1.WebDevService/SendEmail`
              : `${ENV.forgeApiUrl}/webdevtoken.v1.WebDevService/SendEmail`;

            const emailBody = {
              to: OWNER_EMAIL,
              subject: `[Moses Digital Engine] New ${categoryLabel} Inquiry from ${input.name}`,
              body: `New contact form submission:\n\nName: ${input.name}\nEmail: ${input.email}\nCategory: ${categoryLabel}${input.organization ? `\nOrganization: ${input.organization}` : ""}\n\nMessage:\n${input.message}\n\n---\nSubmitted: ${new Date().toISOString()}\nReply directly to: ${input.email}`,
            };

            const emailRes = await fetch(emailEndpoint, {
              method: "POST",
              headers: {
                accept: "application/json",
                authorization: `Bearer ${ENV.forgeApiKey}`,
                "content-type": "application/json",
                "connect-protocol-version": "1",
              },
              body: JSON.stringify(emailBody),
            });

            if (!emailRes.ok) {
              console.warn("[Contact] Email send failed:", emailRes.status, await emailRes.text().catch(() => ""));
            }
          }
        } catch (err) {
          console.warn("[Contact] Email notification failed:", err);
        }

        return {
          success: true,
          id: contact.id,
          message: "Your message has been received. We'll be in touch.",
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
