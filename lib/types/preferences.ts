import { Currency } from './income';

export interface UserPreferences {
  id: string;
  userId: string;
  currency: Currency;
  locale: string;
  timezone: string;
  dateFormat: string;
  numberFormat: string;
  defaultIncomeCategory: string;
  preferredIncomeEntryDate: number; // Day of month (1-31)
  notifications: NotificationPreferences;
  privacy: PrivacyPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationPreferences {
  incomeReminders: boolean;
  budgetAlerts: boolean;
  goalReminders: boolean;
  weeklyReports: boolean;
  monthlyReports: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
}

export interface PrivacyPreferences {
  shareAnalytics: boolean;
  dataRetention: number; // Days
  exportData: boolean;
  deleteOnRequest: boolean;
}

export interface UserPreferencesFormData {
  currency: Currency;
  locale: string;
  timezone: string;
  dateFormat: string;
  defaultIncomeCategory: string;
  preferredIncomeEntryDate: number;
  incomeReminders: boolean;
  budgetAlerts: boolean;
  goalReminders: boolean;
  weeklyReports: boolean;
  monthlyReports: boolean;
  emailNotifications: boolean;
}