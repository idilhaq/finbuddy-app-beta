"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2, DollarSign, TrendingUp, PieChart, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        router.push("/dashboard");
      }
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (user) {
    return null; // Will redirect to dashboard
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <DollarSign className="h-12 w-12 text-blue-600" />
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 ml-2">
              FinBuddy
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Your Personal Finance Companion
          </p>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
            Take control of your finances with our easy-to-use budgeting tools, 
            expense tracking, and financial goal management.
          </p>
          <Button 
            size="lg" 
            className="text-lg px-8 py-6"
            onClick={() => router.push("/auth")}
          >
            Get Started Today
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Budget Tracking
              </CardTitle>
              <CardDescription>
                Monitor your income and expenses with intuitive tools
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Keep track of where your money goes and stay within your budget limits.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-600" />
                Financial Goals
              </CardTitle>
              <CardDescription>
                Set and achieve your savings and financial objectives
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Create realistic goals and track your progress towards financial freedom.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-purple-600" />
                Expense Analytics
              </CardTitle>
              <CardDescription>
                Visualize your spending patterns and trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Get insights into your spending habits with detailed charts and reports.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Your Financial Journey?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of users who have taken control of their finances with FinBuddy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => router.push("/auth")}
            >
              Sign Up Free
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => router.push("/auth")}
            >
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
