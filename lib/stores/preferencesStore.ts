import { UserPreferences, NotificationPreferences, PrivacyPreferences } from '@/lib/types/preferences';
import { Currency } from '@/lib/types/income';

class PreferencesStore {
  private preferences: UserPreferences[] = [];
  private readonly STORAGE_KEY = 'finbuddy_preferences';

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        try {
          this.preferences = JSON.parse(stored);
        } catch (error) {
          console.error('Error loading preferences from storage:', error);
          this.preferences = [];
        }
      }
    }
  }

  private saveToStorage(): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.preferences));
    }
  }

  private getDefaultPreferences(userId: string): UserPreferences {
    return {
      id: crypto.randomUUID(),
      userId,
      currency: Currency.USD,
      locale: 'en-US',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      dateFormat: 'MM/DD/YYYY',
      numberFormat: 'en-US',
      defaultIncomeCategory: 'salary',
      preferredIncomeEntryDate: 1, // First day of month
      notifications: {
        incomeReminders: true,
        budgetAlerts: true,
        goalReminders: true,
        weeklyReports: false,
        monthlyReports: true,
        emailNotifications: true,
        pushNotifications: false,
      },
      privacy: {
        shareAnalytics: false,
        dataRetention: 365, // 1 year
        exportData: true,
        deleteOnRequest: true,
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  getUserPreferences(userId: string): UserPreferences {
    let userPrefs = this.preferences.find(pref => pref.userId === userId);
    
    if (!userPrefs) {
      // Create default preferences for new user
      userPrefs = this.getDefaultPreferences(userId);
      this.preferences.push(userPrefs);
      this.saveToStorage();
    }
    
    return userPrefs;
  }

  updatePreferences(userId: string, updates: Partial<Omit<UserPreferences, 'id' | 'userId' | 'createdAt'>>): UserPreferences {
    const prefsIndex = this.preferences.findIndex(pref => pref.userId === userId);
    
    if (prefsIndex === -1) {
      // Create new preferences if they don't exist
      const newPrefs = {
        ...this.getDefaultPreferences(userId),
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      this.preferences.push(newPrefs);
      this.saveToStorage();
      return newPrefs;
    }

    // Update existing preferences
    this.preferences[prefsIndex] = {
      ...this.preferences[prefsIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.saveToStorage();
    return this.preferences[prefsIndex];
  }

  updateNotificationPreferences(userId: string, notifications: Partial<NotificationPreferences>): UserPreferences {
    const userPrefs = this.getUserPreferences(userId);
    return this.updatePreferences(userId, {
      notifications: { ...userPrefs.notifications, ...notifications }
    });
  }

  updatePrivacyPreferences(userId: string, privacy: Partial<PrivacyPreferences>): UserPreferences {
    const userPrefs = this.getUserPreferences(userId);
    return this.updatePreferences(userId, {
      privacy: { ...userPrefs.privacy, ...privacy }
    });
  }

  // Helper methods for common preferences
  getUserCurrency(userId: string): Currency {
    return this.getUserPreferences(userId).currency;
  }

  getUserLocale(userId: string): string {
    return this.getUserPreferences(userId).locale;
  }

  getUserTimezone(userId: string): string {
    return this.getUserPreferences(userId).timezone;
  }

  getPreferredIncomeEntryDate(userId: string): number {
    return this.getUserPreferences(userId).preferredIncomeEntryDate;
  }

  formatCurrency(userId: string, amount: number): string {
    const prefs = this.getUserPreferences(userId);
    return new Intl.NumberFormat(prefs.locale, {
      style: 'currency',
      currency: prefs.currency,
      minimumFractionDigits: 2,
    }).format(amount);
  }

  formatDate(userId: string, date: Date): string {
    const prefs = this.getUserPreferences(userId);
    return new Intl.DateTimeFormat(prefs.locale).format(date);
  }
}

export const preferencesStore = new PreferencesStore();