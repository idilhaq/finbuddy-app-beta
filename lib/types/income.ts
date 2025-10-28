export interface Income {
  id: string;
  userId: string;
  source: string;
  amount: number;
  currency: string;
  date: string; // ISO date string
  description?: string;
  category: IncomeCategory;
  isRecurring: boolean;
  recurringFrequency?: RecurringFrequency;
  preferredEntryDate?: number; // Day of month (1-31) for recurring income
  metadata: IncomeMetadata;
  createdAt: string;
  updatedAt: string;
}

export interface IncomeMetadata {
  tags?: string[];
  notes?: string;
  attachment?: string; // File path or URL
  taxable?: boolean;
  verified?: boolean;
}

export enum IncomeCategory {
  SALARY = 'salary',
  FREELANCE = 'freelance',
  BUSINESS = 'business',
  INVESTMENT = 'investment',
  RENTAL = 'rental',
  PENSION = 'pension',
  GOVERNMENT = 'government',
  GIFT = 'gift',
  OTHER = 'other',
}

export enum RecurringFrequency {
  WEEKLY = 'weekly',
  BI_WEEKLY = 'bi_weekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
}

export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
  CAD = 'CAD',
  AUD = 'AUD',
  JPY = 'JPY',
  CNY = 'CNY',
  INR = 'INR',
  BRL = 'BRL',
  MXN = 'MXN',
}

export interface IncomeFormData {
  source: string;
  amount: string;
  currency: Currency;
  date: Date;
  description?: string;
  category: IncomeCategory;
  isRecurring: boolean;
  recurringFrequency?: RecurringFrequency;
  preferredEntryDate?: number;
  taxable?: boolean;
  notes?: string;
}

export interface IncomeFilters {
  category?: IncomeCategory;
  currency?: Currency;
  dateFrom?: Date;
  dateTo?: Date;
  source?: string;
  minAmount?: number;
  maxAmount?: number;
}

export interface IncomeStats {
  totalIncome: number;
  averageIncome: number;
  monthlyIncome: number;
  yearlyIncome: number;
  topSource: string;
  currencyBreakdown: Record<Currency, number>;
  categoryBreakdown: Record<IncomeCategory, number>;
}