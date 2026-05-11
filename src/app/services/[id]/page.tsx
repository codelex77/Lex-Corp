"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import MainLayout from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { supabase } from "@/lib/supabase/client";
import { CATEGORIES, LOCATIONS, formatCurrency } from "@/lib/utils";
import type { Service, Profile, Review } from "@/types";
import { MapPin, Star, Calendar, Clock, MessageSquare, Loader2, CheckCircle, ThumbsUp } from "lucide-react";
import Link from "next/link";

export default function ServiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { profile, loading: authLoading } = useAuth();
  const [service, setService] = useState<(Service & { provider?: Profile }) | null>(null);
  const [reviews, setReviews] = useState<(Review & { reviewer?: Profile })[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (params.id) {
      fetchService();
    }
  }, [params.id]);

  const fetchService = async () => {
    try {
      const { data, error } = await supabase
        .from("services")
        .select("*, provider:profiles(*)")
        .eq("id", params.id)
        .single();

      if (error) throw error;
      setService(data);

      const { data: reviewsData } = await supabase
        .from("reviews")
        .select("*, reviewer:profiles(*)")
        .eq("provider_id", data.provider_id)
        .order("created_at", { ascending: false })
        .limit(5);

      setReviews(reviewsData || []);
    } catch (error) {
      console.error("Error fetching service:", error);
      router.push("/search");
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!profile) {
      router.push("/login");
      return;
    }

    if (!scheduledDate || !scheduledTime) {
      return;
    }

    setBookingLoading(true);
    try {
      const scheduledAt = new Date(`${scheduledDate}T${scheduledTime}`).toISOString();

      const { data, error } = await supabase.from("bookings").insert({
        customer_id: profile.id,
        provider_id: service!.provider_id,
        service_id: service!.id,
        status: "pending",
        scheduled_at: scheduledAt,
        notes: notes || null,
        total_price: service!.price,
      });

      if (error) throw error;

      setBookingOpen(false);
      router.push("/bookings");
    } catch (error) {
      console.error("Error creating booking:", error);
    } finally {
      setBookingLoading(false);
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!service) {
    return (
      <MainLayout>
        <div className="container py-12 text-center">
          <p>Service not found</p>
          <Link href="/search">
            <Button className="mt-4">Back to Search</Button>
          </Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Service Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <Badge variant="secondary">
                    {CATEGORIES.find((c) => c.value === service.category)?.label}
                  </Badge>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="h-5 w-5 fill-current" />
                    <span className="font-medium">4.8</span>
                    <span className="text-muted-foreground text-sm">({reviews.length} reviews)</span>
                  </div>
                </div>
                <CardTitle className="text-3xl mt-4">{service.title}</CardTitle>
                {service.location && (
                  <CardDescription className="flex items-center gap-1 text-base">
                    <MapPin className="h-4 w-4" />
                    {service.location}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                {service.image_url && (
                  <div className="mb-6 rounded-lg overflow-hidden">
                    <img
                      src={service.image_url}
                      alt={service.title}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                )}
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground">
                  {service.description || "No description provided by the service provider."}
                </p>
              </CardContent>
            </Card>

            {/* Provider Info */}
            <Card>
              <CardHeader>
                <CardTitle>About the Provider</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={service.provider?.avatar_url} />
                    <AvatarFallback className="text-lg">
                      {service.provider ? getInitials(service.provider.full_name) : "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{service.provider?.full_name}</h3>
                    <p className="text-sm text-muted-foreground">{service.provider?.location}</p>
                    {service.provider?.bio && (
                      <p className="mt-2 text-sm">{service.provider.bio}</p>
                    )}
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Verified</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <ThumbsUp className="h-4 w-4 text-primary" />
                        <span>98% positive</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader>
                <CardTitle>Reviews ({reviews.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {reviews.length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">No reviews yet</p>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b pb-4 last:border-0">
                        <div className="flex items-center gap-3 mb-2">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={review.reviewer?.avatar_url} />
                            <AvatarFallback>
                              {review.reviewer ? getInitials(review.reviewer.full_name) : "?"}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{review.reviewer?.full_name}</p>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        {review.comment && (
                          <p className="text-sm text-muted-foreground">{review.comment}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-2xl">{formatCurrency(service.price)}</CardTitle>
                <CardDescription>
                  {service.price_type === "hourly" && "per hour"}
                  {service.price_type === "fixed" && "fixed price"}
                  {service.price_type === "quote" && "price on quote"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full" size="lg">
                      <Calendar className="h-4 w-4 mr-2" />
                      Book Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Book Service</DialogTitle>
                      <DialogDescription>
                        Schedule a time for {service.title}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Date</Label>
                          <Input
                            type="date"
                            value={scheduledDate}
                            onChange={(e) => setScheduledDate(e.target.value)}
                            min={new Date().toISOString().split("T")[0]}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Time</Label>
                          <Input
                            type="time"
                            value={scheduledTime}
                            onChange={(e) => setScheduledTime(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Notes (optional)</Label>
                        <Textarea
                          placeholder="Any special instructions or details..."
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                        />
                      </div>
                      <div className="p-4 bg-muted rounded-lg">
                        <div className="flex justify-between mb-2">
                          <span>Service</span>
                          <span>{formatCurrency(service.price)}</span>
                        </div>
                        <div className="flex justify-between font-semibold">
                          <span>Total</span>
                          <span>{formatCurrency(service.price)}</span>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setBookingOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleBooking} disabled={bookingLoading || !scheduledDate || !scheduledTime}>
                        {bookingLoading ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Booking...
                          </>
                        ) : (
                          "Confirm Booking"
                        )}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Link href={`/chat/new?provider=${service.provider_id}&service=${service.id}`}>
                  <Button variant="outline" className="w-full" size="lg">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Message Provider
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Quick Info */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Response time</p>
                    <p className="text-sm text-muted-foreground">Usually responds within 1 hour</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-medium">Quality guarantee</p>
                    <p className="text-sm text-muted-foreground">Satisfaction guaranteed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}