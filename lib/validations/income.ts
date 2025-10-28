import { z } from "zod";
import { Currency, IncomeCategory, RecurringFrequency } from "@/lib/types/income";

export const incomeSchema = z.object({
  source: z
    .string()
    .min(1, "Income source is required")
    .max(100, "Source name is too long"),
  amount: z
    .string()
    .min(1, "Amount is required")
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num > 0;
    }, "Amount must be a positive number"),
  currency: z.nativeEnum(Currency, {
    message: "Please select a valid currency",
  }),
  date: z.date({
    message: "Date is required",
  }),
  description: z
    .string()
    .max(500, "Description is too long")
    .optional(),
  category: z.nativeEnum(IncomeCategory, {
    message: "Please select a valid category",
  }),
  isRecurring: z.boolean(),
  recurringFrequency: z
    .nativeEnum(RecurringFrequency)
    .optional(),
  preferredEntryDate: z
    .number()
    .min(1, "Day must be between 1 and 31")
    .max(31, "Day must be between 1 and 31")
    .optional(),
  taxable: z.boolean(),
  notes: z
    .string()
    .max(1000, "Notes are too long")
    .optional(),
}).refine((data) => {
  // If recurring is true, frequency must be provided
  if (data.isRecurring && !data.recurringFrequency) {
    return false;
  }
  return true;
}, {
  message: "Recurring frequency is required for recurring income",
  path: ["recurringFrequency"],
});

export type IncomeFormData = z.infer<typeof incomeSchema>;

// Schema for income filters
export const incomeFiltersSchema = z.object({
  category: z.nativeEnum(IncomeCategory).optional(),
  currency: z.nativeEnum(Currency).optional(),
  dateFrom: z.date().optional(),
  dateTo: z.date().optional(),
  source: z.string().optional(),
  minAmount: z.number().min(0).optional(),
  maxAmount: z.number().min(0).optional(),
}).refine((data) => {
  if (data.minAmount && data.maxAmount && data.minAmount > data.maxAmount) {
    return false;
  }
  if (data.dateFrom && data.dateTo && data.dateFrom > data.dateTo) {
    return false;
  }
  return true;
}, {
  message: "Invalid filter range",
});

export type IncomeFiltersFormData = z.infer<typeof incomeFiltersSchema>;