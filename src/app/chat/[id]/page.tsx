"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import MainLayout from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { supabase } from "@/lib/supabase/client";
import { formatDateTime, getRelativeTime } from "@/lib/utils";
import type { Message, Booking } from "@/types";
import { Send, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

export default function ChatPage() {
  const params = useParams();
  const router = useRouter();
  const { profile, loading: authLoading } = useAuth();
  const [messages, setMessages] = useState<(Message & { sender?: any })[]>([]);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [otherUser, setOtherUser] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!authLoading && !profile) {
      router.push("/login");
      return;
    }

    if (profile && params.id) {
      fetchChatData();
    }
  }, [profile, params.id, authLoading]);

  const fetchChatData = async () => {
    try {
      const { data: bookingData } = await supabase
        .from("bookings")
        .select(`
          *,
          customer:profiles!bookings_customer_id_fkey(*),
          provider:profiles!bookings_provider_id_fkey(*),
          service:services(*)
        `)
        .eq("id", params.id)
        .single();

      if (!bookingData) {
        router.push("/messages");
        return;
      }

      setBooking(bookingData);
      setOtherUser(
        profile?.role === "provider" ? bookingData.customer : bookingData.provider
      );

      const { data: messagesData } = await supabase
        .from("messages")
        .select("*, sender:profiles(*)")
        .eq("booking_id", params.id)
        .order("created_at", { ascending: true });

      setMessages(messagesData || []);

      await supabase
        .from("messages")
        .update({ is_read: true })
        .eq("booking_id", params.id)
        .neq("sender_id", profile?.id);
    } catch (error) {
      console.error("Error fetching chat:", error);
    } finally {
      setLoading(false);
    }
  };

  const subscribeToMessages = useCallback(() => {
    const channel = supabase
      .channel(`chat-${params.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `booking_id=eq.${params.id}`,
        },
        async (payload) => {
          const { data: senderData } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", payload.new.sender_id)
            .single();

          const newMessageWithSender = {
            id: payload.new.id,
            booking_id: payload.new.booking_id,
            sender_id: payload.new.sender_id,
            content: payload.new.content,
            is_read: payload.new.is_read,
            created_at: payload.new.created_at,
            sender: senderData,
          };

          setMessages((prev) => [...prev, newMessageWithSender as Message & { sender?: any }]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [params.id]);

  useEffect(() => {
    if (params.id) {
      const unsubscribe = subscribeToMessages();
      return unsubscribe;
    }
  }, [subscribeToMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !profile) return;

    setSending(true);
    try {
      await supabase.from("messages").insert({
        booking_id: params.id,
        sender_id: profile.id,
        content: newMessage.trim(),
        is_read: false,
      });

      setNewMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setSending(false);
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
      <div className="container py-8 max-w-4xl">
        <div className="mb-6">
          <Link href="/messages" className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Messages
          </Link>
          {otherUser && (
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={otherUser.avatar_url} />
                <AvatarFallback>{getInitials(otherUser.full_name)}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">{otherUser.full_name}</h1>
                {booking?.service && (
                  <p className="text-muted-foreground">
                    Regarding: {booking.service.title}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <Card className="h-[calc(100vh-300px)] flex flex-col">
          <CardHeader className="border-b py-4">
            <CardTitle className="text-base">Conversation</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p>No messages yet. Start the conversation!</p>
              </div>
            ) : (
              messages.map((message) => {
                const isOwn = message.sender_id === profile?.id;
                return (
                  <div
                    key={message.id}
                    className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg px-4 py-2 ${
                        isOwn
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      <p className="break-words">{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          isOwn ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        {getRelativeTime(message.created_at)}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </CardContent>
          <div className="border-t p-4">
            <form onSubmit={sendMessage} className="flex gap-2">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
                disabled={sending}
              />
              <Button type="submit" disabled={sending || !newMessage.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}