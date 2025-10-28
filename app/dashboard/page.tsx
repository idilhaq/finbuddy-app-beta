"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { 
  User, 
  TrendingUp, 
  DollarSign, 
  Target,
  CreditCard,
  BarChart3,
  AlertCircle,
  CheckCircle
} from "lucide-react";

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth");
    }
  }, [user, isLoading, router]);

  if (!user) {
    return null; // Will redirect to auth
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user.email.split('@')[0]}! Here's your financial overview.
          </p>
        </div>
        <Badge variant="outline" className="w-fit">
          <CheckCircle className="h-3 w-3 mr-1" />
          Account Active
        </Badge>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$0.00</div>
            <p className="text-xs text-muted-foreground">
              Connect your accounts to see balance
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$0.00</div>
            <p className="text-xs text-muted-foreground">
              No expenses tracked yet
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Used</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0%</div>
            <p className="text-xs text-muted-foreground">
              Set up a budget to track spending
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Goals</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground">
              Create your first financial goal
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Account Information
            </CardTitle>
            <CardDescription>
              Your profile and account settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Email:</span>
              <span className="text-sm text-muted-foreground">{user.email}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Member since:</span>
              <span className="text-sm text-muted-foreground">Today</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Account Status:</span>
              <Badge variant="outline" className="text-xs">
                <CheckCircle className="h-3 w-3 mr-1" />
                Active
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Getting Started
            </CardTitle>
            <CardDescription>
              Complete these steps to get the most out of FinBuddy
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm">Account created</span>
            </div>
            <div className="flex items-center gap-3">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              <span className="text-sm">Set up your first budget</span>
              <Badge variant="secondary">Soon</Badge>
            </div>
            <div className="flex items-center gap-3">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              <span className="text-sm">Add your first expense</span>
              <Badge variant="secondary">Soon</Badge>
            </div>
            <div className="flex items-center gap-3">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              <span className="text-sm">Create a financial goal</span>
              <Badge variant="secondary">Soon</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Features Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Coming Soon
          </CardTitle>
          <CardDescription>
            Exciting features we're working on for you
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-3 p-3 rounded-lg border">
              <BarChart3 className="h-8 w-8 text-blue-500" />
              <div>
                <h4 className="font-medium">Budget Tracking</h4>
                <p className="text-sm text-muted-foreground">Smart budget management</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg border">
              <CreditCard className="h-8 w-8 text-green-500" />
              <div>
                <h4 className="font-medium">Expense Tracking</h4>
                <p className="text-sm text-muted-foreground">Automatic categorization</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg border">
              <Target className="h-8 w-8 text-purple-500" />
              <div>
                <h4 className="font-medium">Financial Goals</h4>
                <p className="text-sm text-muted-foreground">Savings goal tracking</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}