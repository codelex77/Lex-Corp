import Link from "next/link";
import MainLayout from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  CheckCircle,
  ArrowRight,
  Shield,
  Calendar,
  MessageSquare
} from "lucide-react";

export default function BecomeProviderPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="container text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            Become a Service Provider
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Grow your business by connecting with customers who need your services.
            Join our network of trusted professionals across Botswana.
          </p>
          <Link href="/signup?role=provider">
            <Button size="lg">
              Get Started
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-12">Why Join Us?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="rounded-full bg-green-100 w-12 h-12 flex items-center justify-center mb-4">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Increase Your Earnings</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Reach more customers and grow your client base.
                  Set your own prices and take control of your income.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="rounded-full bg-blue-100 w-12 h-12 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Build Your Reputation</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Collect reviews and ratings from satisfied customers.
                  Showcase your skills and build trust with new clients.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="rounded-full bg-purple-100 w-12 h-12 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>Flexible Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Work when it suits you. Accept bookings that fit your availability
                  and manage your own time.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="rounded-full bg-orange-100 w-12 h-12 flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle>Easy Booking Management</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Keep track of all your bookings in one place.
                  Get notified instantly when you receive new requests.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="rounded-full bg-pink-100 w-12 h-12 flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-pink-600" />
                </div>
                <CardTitle>Direct Communication</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Chat with customers easily to discuss requirements
                  and provide updates on your work.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="rounded-full bg-teal-100 w-12 h-12 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-teal-600" />
                </div>
                <CardTitle>Secure Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Get paid reliably through our secure platform.
                  No worries about chasing payments.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-muted/50 py-16">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-12">How to Get Started</h2>
          <div className="max-w-2xl mx-auto">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Create Your Account</h3>
                  <p className="text-muted-foreground">
                    Sign up as a service provider and complete your profile.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Verify Your Identity</h3>
                  <p className="text-muted-foreground">
                    Complete the verification process to build trust with customers.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-lg">List Your Services</h3>
                  <p className="text-muted-foreground">
                    Create detailed listings for the services you offer.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Start Accepting Bookings</h3>
                  <p className="text-muted-foreground">
                    Once approved, you can start receiving and accepting booking requests.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-2">Is there a fee to join?</h3>
              <p className="text-muted-foreground">
                Creating an account is free. We take a small commission on completed bookings
                to support the platform.
              </p>
            </div>

            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-2">How do I get paid?</h3>
              <p className="text-muted-foreground">
                Payments are processed through the platform. You&apos;ll receive funds
                directly to your registered account after job completion.
              </p>
            </div>

            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-2">What categories can I offer?</h3>
              <p className="text-muted-foreground">
                You can offer any service category including plumbing, electrical work,
                cleaning, gardening, painting, and more.
              </p>
            </div>

            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-2">How do reviews work?</h3>
              <p className="text-muted-foreground">
                After completing a booking, customers can leave a review.
                Good reviews help you attract more customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Grow Your Business?</h2>
          <p className="text-primary-foreground/80 mb-8">
            Join hundreds of service providers already on our platform
          </p>
          <Link href="/signup?role=provider">
            <Button variant="secondary" size="lg">
              Create Provider Account
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </MainLayout>
  );
}