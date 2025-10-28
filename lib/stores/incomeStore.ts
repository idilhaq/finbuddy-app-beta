import { Income, IncomeFilters, IncomeStats, Currency, IncomeCategory } from '@/lib/types/income';

class IncomeStore {
  private incomes: Income[] = [];
  private readonly STORAGE_KEY = 'finbuddy_incomes';

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        try {
          this.incomes = JSON.parse(stored);
        } catch (error) {
          console.error('Error loading incomes from storage:', error);
          this.incomes = [];
        }
      }
    }
  }

  private saveToStorage(): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.incomes));
    }
  }

  createIncome(userId: string, incomeData: Omit<Income, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Income {
    const newIncome: Income = {
      ...incomeData,
      id: crypto.randomUUID(),
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.incomes.push(newIncome);
    this.saveToStorage();
    return newIncome;
  }

  getUserIncomes(userId: string, filters?: IncomeFilters): Income[] {
    let userIncomes = this.incomes.filter(income => income.userId === userId);

    if (filters) {
      if (filters.category) {
        userIncomes = userIncomes.filter(income => income.category === filters.category);
      }
      if (filters.currency) {
        userIncomes = userIncomes.filter(income => income.currency === filters.currency);
      }
      if (filters.dateFrom) {
        userIncomes = userIncomes.filter(income => new Date(income.date) >= filters.dateFrom!);
      }
      if (filters.dateTo) {
        userIncomes = userIncomes.filter(income => new Date(income.date) <= filters.dateTo!);
      }
      if (filters.source) {
        userIncomes = userIncomes.filter(income => 
          income.source.toLowerCase().includes(filters.source!.toLowerCase())
        );
      }
      if (filters.minAmount) {
        userIncomes = userIncomes.filter(income => income.amount >= filters.minAmount!);
      }
      if (filters.maxAmount) {
        userIncomes = userIncomes.filter(income => income.amount <= filters.maxAmount!);
      }
    }

    return userIncomes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  getIncomeById(id: string): Income | undefined {
    return this.incomes.find(income => income.id === id);
  }

  updateIncome(id: string, updates: Partial<Omit<Income, 'id' | 'userId' | 'createdAt'>>): Income | null {
    const incomeIndex = this.incomes.findIndex(income => income.id === id);
    
    if (incomeIndex === -1) {
      return null;
    }

    this.incomes[incomeIndex] = {
      ...this.incomes[incomeIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.saveToStorage();
    return this.incomes[incomeIndex];
  }

  deleteIncome(id: string): boolean {
    const incomeIndex = this.incomes.findIndex(income => income.id === id);
    
    if (incomeIndex === -1) {
      return false;
    }

    this.incomes.splice(incomeIndex, 1);
    this.saveToStorage();
    return true;
  }

  getIncomeStats(userId: string, currency?: Currency): IncomeStats {
    const userIncomes = this.getUserIncomes(userId);
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();
    
    // Filter by currency if specified
    const filteredIncomes = currency 
      ? userIncomes.filter(income => income.currency === currency)
      : userIncomes;

    if (filteredIncomes.length === 0) {
      return {
        totalIncome: 0,
        averageIncome: 0,
        monthlyIncome: 0,
        yearlyIncome: 0,
        topSource: '',
        currencyBreakdown: {} as Record<Currency, number>,
        categoryBreakdown: {} as Record<IncomeCategory, number>,
      };
    }

    // Calculate totals
    const totalIncome = filteredIncomes.reduce((sum, income) => sum + income.amount, 0);
    const averageIncome = totalIncome / filteredIncomes.length;

    // Monthly income (current month)
    const monthlyIncome = filteredIncomes
      .filter(income => {
        const incomeDate = new Date(income.date);
        return incomeDate.getFullYear() === currentYear && incomeDate.getMonth() === currentMonth;
      })
      .reduce((sum, income) => sum + income.amount, 0);

    // Yearly income (current year)
    const yearlyIncome = filteredIncomes
      .filter(income => new Date(income.date).getFullYear() === currentYear)
      .reduce((sum, income) => sum + income.amount, 0);

    // Top source
    const sourceMap = new Map<string, number>();
    filteredIncomes.forEach(income => {
      const current = sourceMap.get(income.source) || 0;
      sourceMap.set(income.source, current + income.amount);
    });
    const topSource = Array.from(sourceMap.entries())
      .sort(([,a], [,b]) => b - a)[0]?.[0] || '';

    // Currency breakdown
    const currencyBreakdown = userIncomes.reduce((acc, income) => {
      acc[income.currency as Currency] = (acc[income.currency as Currency] || 0) + income.amount;
      return acc;
    }, {} as Record<Currency, number>);

    // Category breakdown
    const categoryBreakdown = filteredIncomes.reduce((acc, income) => {
      acc[income.category] = (acc[income.category] || 0) + income.amount;
      return acc;
    }, {} as Record<IncomeCategory, number>);

    return {
      totalIncome,
      averageIncome,
      monthlyIncome,
      yearlyIncome,
      topSource,
      currencyBreakdown,
      categoryBreakdown,
    };
  }

  getRecurringIncomes(userId: string): Income[] {
    return this.getUserIncomes(userId).filter(income => income.isRecurring);
  }

  // Helper method to format currency
  formatCurrency(amount: number, currency: Currency, locale: string = 'en-US'): string {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
    }).format(amount);
  }
}

export const incomeStore = new IncomeStore();