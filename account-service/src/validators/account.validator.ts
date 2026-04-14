import { z } from "zod";

export const createAccountSchema = z.object({
  customerId: z.string().min(1),
});

export const transactionSchema = z.object({
  amount: z.number().positive(),
});