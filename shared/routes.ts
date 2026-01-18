import { z } from 'zod';
import { insertCoachSchema, insertReviewSchema, insertUserSchema, coaches, reviews, users } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const registerInputSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  instagram: z.string().optional(),
  profilePicture: z.string().optional(),
  isAthlete: z.boolean().default(false),
  isCoach: z.boolean().default(false),
  verificationAnswer: z.string().min(1, "Verification answer is required"),
});

export const api = {
  coaches: {
    list: {
      method: 'GET' as const,
      path: '/api/coaches',
      input: z.object({
        search: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof coaches.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/coaches/:id',
      responses: {
        200: z.custom<typeof coaches.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  reviews: {
    create: {
      method: 'POST' as const,
      path: '/api/reviews',
      input: insertReviewSchema,
      responses: {
        201: z.custom<typeof reviews.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  auth: {
    register: {
      method: 'POST' as const,
      path: '/api/auth/register',
      input: registerInputSchema,
      responses: {
        201: z.object({
          id: z.number(),
          name: z.string(),
          email: z.string(),
          isAthlete: z.boolean(),
          isCoach: z.boolean(),
        }),
        400: errorSchemas.validation,
      },
    },
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
