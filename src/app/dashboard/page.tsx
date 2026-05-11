"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import MainLayout from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase/client";
import { formatCurrency, formatDate, BOOKING_STATUSES } from "@/lib/utils";
import type { Booking, Service } from "@/types";
import { Calendar, Clock, MapPin, MessageSquare, Plus, Star, TrendingUp, Loader2 } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { profile, loading: authLoading } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    activeBookings: 0,
    completedBookings: 0,
    totalSpent: 0,
    servicesCount: 0,
  });
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [featuredServices, setFeaturedServices] = useState<(Service & { provider?: any })[]>([]);

  useEffect(() => {
    if (!authLoading && !profile) {
      router.push("/login");
      return;
    }

    if (profile) {
      fetchDashboardData();
    }
  }, [profile, authLoading]);

  const fetchDashboardData = async () => {
    try {
      if (profile?.role === "provider") {
        const { data: servicesData } = await supabase
          .from("services")
          .select("id")
          .eq("provider_id", profile.id);

        const servicesCount = servicesData?.length || 0;

        const { data: bookingsData } = await supabase
          .from("bookings")
          .select("*, customer:profiles(*), service:services(*)")
          .eq("provider_id", profile.id)
          .order("created_at", { ascending: false })
          .limit(5);

        const activeBookings = bookingsData?.filter((b: any) => 
          ["pending", "confirmed"].includes(b.status)
        ).length || 0;
        const completedBookings = bookingsData?.filter((b: any) => 
          b.status === "completed"
        ).length || 0;

        setStats({
          activeBookings,
          completedBookings,
          totalSpent: 0,
          servicesCount,
        });
        setRecentBookings(bookingsData || []);
      } else {
        const { data: bookingsData } = await supabase
          .from("bookings")
          .select("*, provider:profiles(*), service:services(*)")
          .eq("customer_id", profile?.id)
          .order("created_at", { ascending: false })
          .limit(5);

        const activeBookings = bookingsData?.filter((b: any) => 
          ["pending", "confirmed"].includes(b.status)
        ).length || 0;
        const completedBookings = bookingsData?.filter((b: any) => 
          b.status === "completed"
        ).length || 0;
        const totalSpent = bookingsData?.reduce((sum: number, b: any) => sum + (b.total_price || 0), 0) || 0;

        setStats({
          activeBookings,
          completedBookings,
          totalSpent,
          servicesCount: 0,
        });
        setRecentBookings(bookingsData || []);
      }

      const { data: servicesData } = await supabase
        .from("services")
        .select("*, provider:profiles(*)")
        .eq("is_active", true)
        .limit(4);

      setFeaturedServices(servicesData || []);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Welcome back, {profile?.full_name?.split(" ")[0]}!
          </h1>
          <p className="text-muted-foreground">
            Here&apos;s what&apos;s happening with your account
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Bookings</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeBookings}</div>
              <p className="text-xs text-muted-foreground">In progress</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {profile?.role === "provider" ? "Completed Jobs" : "Completed Bookings"}
              </CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completedBookings}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>
          {profile?.role !== "provider" && (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(stats.totalSpent)}</div>
                <p className="text-xs text-muted-foreground">BWP</p>
              </CardContent>
            </Card>
          )}
          {profile?.role === "provider" && (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">My Services</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.servicesCount}</div>
                <p className="text-xs text-muted-foreground">Active listings</p>
              </CardContent>
            </Card>
          )}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Role</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold capitalize">{profile?.role}</div>
              <p className="text-xs text-muted-foreground">
                {profile?.role === "provider" ? "Service Provider" : profile?.role === "admin" ? "Administrator" : "Customer"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Bookings */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Bookings</CardTitle>
                  <CardDescription>Your latest booking activity</CardDescription>
                </div>
                <Link href="/bookings">
                  <Button variant="outline" size="sm">View All</Button>
                </Link>
              </CardHeader>
              <CardContent>
                {recentBookings.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No bookings yet</p>
                    <Link href="/search">
                      <Button className="mt-4" size="sm">Find Services</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-4 rounded-lg border"
                      >
                        <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage
                              src={profile?.role === "provider" 
                                ? (booking as any).customer?.avatar_url 
                                : (booking as any).provider?.avatar_url}
                            />
                            <AvatarFallback>
                              {profile?.role === "provider"
                                ? getInitials((booking as any).customer?.full_name || "?")
                                : getInitials((booking as any).provider?.full_name || "?")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">
                              {profile?.role === "provider"
                                ? (booking as any).customer?.full_name
                                : (booking as any).service?.title || (booking as any).provider?.full_name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {booking.scheduled_at ? formatDate(booking.scheduled_at) : "Not scheduled"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge className={BOOKING_STATUSES[booking.status]?.color}>
                            {BOOKING_STATUSES[booking.status]?.label}
                          </Badge>
                          <span className="font-semibold">
                            {formatCurrency(booking.total_price)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions / Featured Services */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {profile?.role === "provider" ? (
                  <>
                    <Link href="/services/create" className="block">
                      <Button className="w-full justify-start" variant="outline">
                        <Plus className="h-4 w-4 mr-2" />
                        Add New Service
                      </Button>
                    </Link>
                    <Link href="/bookings" className="block">
                      <Button className="w-full justify-start" variant="outline">
                        <Calendar className="h-4 w-4 mr-2" />
                        View Bookings
                      </Button>
                    </Link>
                    <Link href="/messages" className="block">
                      <Button className="w-full justify-start" variant="outline">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Messages
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/search" className="block">
                      <Button className="w-full justify-start" variant="outline">
                        <Calendar className="h-4 w-4 mr-2" />
                        Find Services
                      </Button>
                    </Link>
                    <Link href="/bookings" className="block">
                      <Button className="w-full justify-start" variant="outline">
                        <Calendar className="h-4 w-4 mr-2" />
                        My Bookings
                      </Button>
                    </Link>
                    <Link href="/messages" className="block">
                      <Button className="w-full justify-start" variant="outline">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Messages
                      </Button>
                    </Link>
                  </>
                )}
              </CardContent>
            </Card>

            {profile?.role === "customer" && (
              <Card>
                <CardHeader>
                  <CardTitle>Featured Services</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {featuredServices.map((service) => (
                    <Link key={service.id} href={`/services/${service.id}`}>
                      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={service.provider?.avatar_url} />
                          <AvatarFallback>
                            {getInitials(service.provider?.full_name || "?")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{service.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatCurrency(service.price)}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                  <Link href="/search" className="block">
                    <Button variant="link" className="w-full">
                      View All Services
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}