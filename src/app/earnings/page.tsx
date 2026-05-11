"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import MainLayout from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/lib/supabase/client";
import { CATEGORIES, LOCATIONS, formatCurrency } from "@/lib/utils";
import { Briefcase, DollarSign, Calendar, TrendingUp, Clock, Loader2, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function EarningsPage() {
  const { profile, loading: authLoading } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [earnings, setEarnings] = useState({
    totalEarnings: 0,
    thisMonth: 0,
    pendingPayments: 0,
    completedJobs: 0,
  });
  const [recentPayouts, setRecentPayouts] = useState<any[]>([]);

  useEffect(() => {
    if (!authLoading && (!profile || profile.role !== "provider")) {
      router.push("/dashboard");
      return;
    }

    if (profile?.role === "provider") {
      fetchEarnings();
    }
  }, [profile, authLoading]);

  const fetchEarnings = async () => {
    try {
      const { data: completedBookings } = await supabase
        .from("bookings")
        .select("total_price, created_at, status")
        .eq("provider_id", profile?.id)
        .eq("status", "completed");

      const { data: pendingBookings } = await supabase
        .from("bookings")
        .select("total_price")
        .eq("provider_id", profile?.id)
        .in("status", ["pending", "confirmed"]);

      const total = completedBookings?.reduce((sum, b) => sum + (b.total_price || 0), 0) || 0;
      const thisMonthTotal = completedBookings
        ?.filter((b) => {
          const date = new Date(b.created_at);
          const now = new Date();
          return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
        })
        .reduce((sum, b) => sum + (b.total_price || 0), 0) || 0;

      const pending = pendingBookings?.reduce((sum, b) => sum + (b.total_price || 0), 0) || 0;

      setEarnings({
        totalEarnings: total,
        thisMonth: thisMonthTotal,
        pendingPayments: pending,
        completedJobs: completedBookings?.length || 0,
      });

      setRecentPayouts(
        completedBookings?.slice(0, 10).map((b) => ({
          amount: b.total_price,
          date: b.created_at,
        })) || []
      );
    } catch (error) {
      console.error("Error fetching earnings:", error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <MainLayout>
      <div className="container py-8">
        <h1 className="text-3xl font-bold mb-8">Earnings</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(earnings.totalEarnings)}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(earnings.thisMonth)}</div>
              <p className="text-xs text-muted-foreground">Current month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(earnings.pendingPayments)}</div>
              <p className="text-xs text-muted-foreground">From active bookings</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completed Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{earnings.completedJobs}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Earnings */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Earnings</CardTitle>
            <CardDescription>Your completed job payments</CardDescription>
          </CardHeader>
          <CardContent>
            {recentPayouts.length === 0 ? (
              <div className="text-center py-8">
                <DollarSign className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No completed earnings yet</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Complete jobs to start earning
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentPayouts.map((payout, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg border"
                  >
                    <div className="flex items-center gap-4">
                      <div className="rounded-full bg-green-100 p-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Job Completed</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(payout.date).toLocaleDateString("en-BW", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">
                        +{formatCurrency(payout.amount)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}