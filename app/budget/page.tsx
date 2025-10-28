"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart3, Plus, Target, TrendingDown, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function BudgetPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Budget</h1>
          <p className="text-muted-foreground">
            Manage your monthly budgets and track your spending limits.
          </p>
        </div>
        <div className="flex gap-2">
          <Button disabled>
            <Plus className="h-4 w-4 mr-2" />
            Create Budget
          </Button>
          <Badge variant="secondary">Coming Soon</Badge>
        </div>
      </div>

      {/* Coming Soon Notice */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Budget Management Coming Soon
          </CardTitle>
          <CardDescription>
            We're working hard to bring you comprehensive budget tracking tools.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-muted-foreground">
            Here's what you can expect from our budget management features:
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 text-green-500 mt-0.5" />
              <div>
                <h4 className="font-medium">Income Tracking</h4>
                <p className="text-sm text-muted-foreground">
                  Track multiple income sources and set monthly income goals.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <TrendingDown className="h-5 w-5 text-red-500 mt-0.5" />
              <div>
                <h4 className="font-medium">Expense Categories</h4>
                <p className="text-sm text-muted-foreground">
                  Organize spending into customizable categories with limits.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Target className="h-5 w-5 text-blue-500 mt-0.5" />
              <div>
                <h4 className="font-medium">Budget Alerts</h4>
                <p className="text-sm text-muted-foreground">
                  Get notified when you're approaching your spending limits.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <BarChart3 className="h-5 w-5 text-purple-500 mt-0.5" />
              <div>
                <h4 className="font-medium">Visual Reports</h4>
                <p className="text-sm text-muted-foreground">
                  See your budget performance with charts and graphs.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t">
            <Button variant="outline" asChild>
              <Link href="/dashboard">
                Return to Dashboard
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}