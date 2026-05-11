"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import MainLayout from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase/client";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import type { Booking, Message } from "@/types";
import { MessageSquare, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

interface ConversationPreview {
  booking: Booking & { customer?: any; provider?: any; service?: any };
  lastMessage?: Message;
  unreadCount: number;
}

export default function MessagesPage() {
  const { profile, loading: authLoading } = useAuth();
  const router = useRouter();
  const [conversations, setConversations] = useState<ConversationPreview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !profile) {
      router.push("/login");
      return;
    }

    if (profile) {
      fetchConversations();
    }
  }, [profile, authLoading]);

  const fetchConversations = async () => {
    try {
      const field = profile?.role === "provider" ? "provider_id" : "customer_id";
      
      const { data: bookingsData } = await supabase
        .from("bookings")
        .select(`
          *,
          customer:profiles!bookings_customer_id_fkey(*),
          provider:profiles!bookings_provider_id_fkey(*),
          service:services(*)
        `)
        .eq(field, profile?.id)
        .order("updated_at", { ascending: false });

      const previews: ConversationPreview[] = [];

      for (const booking of bookingsData || []) {
        const { data: messagesData } = await supabase
          .from("messages")
          .select("*")
          .eq("booking_id", booking.id)
          .order("created_at", { ascending: false })
          .limit(1);

        const { count } = await supabase
          .from("messages")
          .select("*", { count: "exact", head: true })
          .eq("booking_id", booking.id)
          .neq("sender_id", profile?.id)
          .eq("is_read", false);

        previews.push({
          booking,
          lastMessage: messagesData?.[0],
          unreadCount: count || 0,
        });
      }

      setConversations(previews);
    } catch (error) {
      console.error("Error fetching conversations:", error);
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
      <div className="container py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Messages</h1>
          <p className="text-muted-foreground">
            Your conversations with {profile?.role === "provider" ? "customers" : "service providers"}
          </p>
        </div>

        {conversations.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No conversations yet</p>
              {profile?.role === "customer" && (
                <Link href="/search">
                  <Button className="mt-4">Find Services</Button>
                </Link>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {conversations.map(({ booking, lastMessage, unreadCount }) => {
              const otherUser = profile?.role === "provider" 
                ? booking.customer 
                : booking.provider;

              return (
                <Link key={booking.id} href={`/chat/${booking.id}`}>
                  <Card className="transition-all hover:border-primary cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={otherUser?.avatar_url} />
                            <AvatarFallback>
                              {getInitials(otherUser?.full_name || "?")}
                            </AvatarFallback>
                          </Avatar>
                          {unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 h-5 w-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                              {unreadCount}
                            </span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold truncate">
                              {otherUser?.full_name}
                            </h3>
                            {lastMessage && (
                              <span className="text-xs text-muted-foreground">
                                {formatDateTime(lastMessage.created_at)}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">
                            {booking.service?.title || "General Inquiry"}
                          </p>
                          {lastMessage && (
                            <p className="text-sm text-muted-foreground truncate mt-1">
                              {lastMessage.sender_id === profile?.id ? "You: " : ""}
                              {lastMessage.content}
                            </p>
                          )}
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </MainLayout>
  );
}