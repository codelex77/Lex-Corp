"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import MainLayout from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/lib/supabase/client";
import { formatCurrency, formatDate, BOOKING_STATUSES } from "@/lib/utils";
import type { Booking } from "@/types";
import { Calendar, Clock, MapPin, MessageSquare, Loader2, Filter } from "lucide-react";
import Link from "next/link";

export default function BookingsPage() {
  const { profile, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    if (!authLoading && !profile) {
      return;
    }

    if (profile) {
      fetchBookings();
    }
  }, [profile, authLoading]);

  const fetchBookings = async () => {
    try {
      const field = profile?.role === "provider" ? "provider_id" : "customer_id";
      const { data, error } = await supabase
        .from("bookings")
        .select(`
          *,
          customer:profiles!bookings_customer_id_fkey(*),
          provider:profiles!bookings_provider_id_fkey(*),
          service:services(*)
        `)
        .eq(field, profile?.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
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

  const filteredBookings = bookings.filter((booking) => {
    if (activeTab === "all") return true;
    if (activeTab === "active") return ["pending", "confirmed"].includes(booking.status);
    if (activeTab === "completed") return booking.status === "completed";
    if (activeTab === "cancelled") return ["rejected", "cancelled"].includes(booking.status);
    return true;
  });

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
          <h1 className="text-3xl font-bold">My Bookings</h1>
          <p className="text-muted-foreground">
            View and manage all your {profile?.role === "provider" ? "bookings" : "bookings"}
          </p>
        </div>

        <Tabs defaultValue="all" onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {filteredBookings.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No bookings found</p>
                  {profile?.role === "customer" && (
                    <Link href="/search">
                      <Button className="mt-4">Find Services</Button>
                    </Link>
                  )}
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map((booking) => {
                  const otherUser = profile?.role === "provider" 
                    ? (booking as any).customer 
                    : (booking as any).provider;
                  
                  return (
                    <Card key={booking.id}>
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <Avatar className="h-14 w-14">
                              <AvatarImage src={otherUser?.avatar_url} />
                              <AvatarFallback>
                                {getInitials(otherUser?.full_name || "?")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-semibold">
                                {profile?.role === "provider"
                                  ? otherUser?.full_name
                                  : (booking as any).service?.title || otherUser?.full_name}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                {profile?.role === "provider"
                                  ? `Customer`
                                  : `Provider: ${otherUser?.full_name}`}
                              </p>
                              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                                {booking.scheduled_at && (
                                  <span className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    {formatDate(booking.scheduled_at)}
                                  </span>
                                )}
                                {(booking as any).service?.location && (
                                  <span className="flex items-center gap-1">
                                    <MapPin className="h-4 w-4" />
                                    {(booking as any).service?.location}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <Badge className={BOOKING_STATUSES[booking.status]?.color}>
                              {BOOKING_STATUSES[booking.status]?.label}
                            </Badge>
                            <div className="text-right">
                              <div className="text-xl font-bold">
                                {formatCurrency(booking.total_price)}
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Booked {formatDate(booking.created_at)}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4 pt-4 border-t">
                          {["pending", "confirmed"].includes(booking.status) && (
                            <Link href={`/chat/${booking.id}`}>
                              <Button variant="outline" size="sm">
                                <MessageSquare className="h-4 w-4 mr-2" />
                                Chat
                              </Button>
                            </Link>
                          )}
                          {profile?.role === "provider" && booking.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                onClick={() => updateBookingStatus(booking.id, "confirmed")}
                              >
                                Accept
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => updateBookingStatus(booking.id, "rejected")}
                              >
                                Decline
                              </Button>
                            </>
                          )}
                          {profile?.role === "customer" && booking.status === "confirmed" && (
                            <Button
                              size="sm"
                              onClick={() => updateBookingStatus(booking.id, "completed")}
                            >
                              Mark as Completed
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}

async function updateBookingStatus(bookingId: string, status: "confirmed" | "rejected" | "completed") {
  try {
    const { error } = await supabase
      .from("bookings")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", bookingId);

    if (error) throw error;
    window.location.reload();
  } catch (error) {
    console.error("Error updating booking:", error);
  }
}