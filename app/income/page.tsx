"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/components/providers/AuthProvider";
import { IncomeForm } from "@/components/income/IncomeForm";
import { incomeStore } from "@/lib/stores/incomeStore";
import { preferencesStore } from "@/lib/stores/preferencesStore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  DollarSign, 
  TrendingUp, 
  Calendar,
  Plus,
  Filter,
  Download,
} from "lucide-react";
import { Income, IncomeFormData, Currency, IncomeCategory } from "@/lib/types/income";
import { useRouter } from "next/navigation";

export default function IncomePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [userCurrency, setUserCurrency] = useState<Currency>(Currency.USD);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user) {
      // Load user preferences
      const preferences = preferencesStore.getUserPreferences(user.id);
      setUserCurrency(preferences.currency);
      
      // Load user incomes
      const userIncomes = incomeStore.getUserIncomes(user.id);
      setIncomes(userIncomes);
    }
  }, [user]);

  const handleIncomeSubmit = async (data: IncomeFormData) => {
    if (!user) return;
    
    setIsSubmitting(true);
    try {
      const incomeData = {
        source: data.source,
        amount: parseFloat(data.amount),
        currency: data.currency,
        date: data.date.toISOString(),
        description: data.description || '',
        category: data.category,
        isRecurring: data.isRecurring,
        recurringFrequency: data.recurringFrequency,
        preferredEntryDate: data.preferredEntryDate,
        metadata: {
          taxable: data.taxable,
          notes: data.notes,
        },
      };

      const newIncome = incomeStore.createIncome(user.id, incomeData);
      setIncomes([newIncome, ...incomes]);
    } catch (error) {
      console.error('Error creating income:', error);
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatCurrency = (amount: number, currency: Currency) => {
    const preferences = preferencesStore.getUserPreferences(user?.id || '');
    return preferencesStore.formatCurrency(user?.id || '', amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const getTotalIncome = () => {
    return incomes
      .filter(income => income.currency === userCurrency)
      .reduce((total, income) => total + income.amount, 0);
  };

  const getMonthlyIncome = () => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    return incomes
      .filter(income => {
        const incomeDate = new Date(income.date);
        return incomeDate.getMonth() === currentMonth && 
               incomeDate.getFullYear() === currentYear &&
               income.currency === userCurrency;
      })
      .reduce((total, income) => total + income.amount, 0);
  };

  if (!user) {
    return null; // Will redirect to auth
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Income Management</h1>
          <p className="text-muted-foreground">
            Track your income from multiple sources and manage recurring payments.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" disabled>
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" disabled>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(getTotalIncome(), userCurrency)}
            </div>
            <p className="text-xs text-muted-foreground">
              {incomes.length} income entries recorded
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(getMonthlyIncome(), userCurrency)}
            </div>
            <p className="text-xs text-muted-foreground">
              Current month income
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Currency</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userCurrency}</div>
            <p className="text-xs text-muted-foreground">
              Primary currency
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="add" className="space-y-6">
        <TabsList>
          <TabsTrigger value="add">Add Income</TabsTrigger>
          <TabsTrigger value="list">Income History</TabsTrigger>
          <TabsTrigger value="recurring">Recurring Income</TabsTrigger>
        </TabsList>
        
        <TabsContent value="add" className="space-y-6">
          <IncomeForm
            onSubmit={handleIncomeSubmit}
            defaultCurrency={userCurrency}
            defaultCategory={IncomeCategory.SALARY}
            preferredEntryDate={1}
            isLoading={isSubmitting}
          />
        </TabsContent>
        
        <TabsContent value="list" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Income History</CardTitle>
              <CardDescription>
                View and manage all your income entries
              </CardDescription>
            </CardHeader>
            <CardContent>
              {incomes.length > 0 ? (
                <div className="space-y-4">
                  {incomes.map((income) => (
                    <div
                      key={income.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{income.source}</h4>
                          <Badge variant="outline">
                            {income.category.replace('_', ' ').toLowerCase()}
                          </Badge>
                          {income.isRecurring && (
                            <Badge variant="secondary">Recurring</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(income.date)} • {income.description || 'No description'}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">
                          {formatCurrency(income.amount, income.currency as Currency)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {income.currency}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Plus className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <h3 className="text-lg font-medium mb-1">No income entries yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Add your first income entry to get started
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="recurring" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recurring Income</CardTitle>
              <CardDescription>
                Manage your regular income sources
              </CardDescription>
            </CardHeader>
            <CardContent>
              {incomes.filter(income => income.isRecurring).length > 0 ? (
                <div className="space-y-4">
                  {incomes
                    .filter(income => income.isRecurring)
                    .map((income) => (
                      <div
                        key={income.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{income.source}</h4>
                            <Badge variant="outline">
                              {income.recurringFrequency?.replace('_', ' ').toLowerCase()}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Next due: {income.preferredEntryDate} of each month
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">
                            {formatCurrency(income.amount, income.currency as Currency)}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {income.currency}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <h3 className="text-lg font-medium mb-1">No recurring income</h3>
                  <p className="text-muted-foreground">
                    Set up recurring income to track regular payments
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}