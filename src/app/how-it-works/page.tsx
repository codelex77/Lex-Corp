import Link from "next/link";
import MainLayout from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Search, 
  Calendar, 
  CheckCircle, 
  MessageSquare, 
  CreditCard, 
  Star,
  Shield,
  Clock,
  Users,
  ArrowRight
} from "lucide-react";

export default function HowItWorksPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="container text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            How Lex Corp Service Hub Works
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Getting help from trusted local service providers is simple.
            Follow these easy steps to find and book the services you need.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/search">
              <Button size="lg">
                Find Services
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="lg" variant="outline">
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* For Customers */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-12">For Customers</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>1. Search</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Browse through hundreds of verified service providers.
                  Filter by category, location, and ratings to find the perfect match.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>2. Connect</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Chat directly with providers to discuss your needs,
                  ask questions, and get quotes before making a decision.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>3. Book</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Choose a time that works for you and book the service.
                  Get instant confirmation and reminders.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>4. Get Service</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Receive quality service from your chosen provider.
                  Track progress and stay updated throughout the job.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <CreditCard className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>5. Pay</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Pay securely through the platform.
                  Your payment is protected until the job is complete.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>6. Review</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Share your experience by leaving a review.
                  Help other customers make informed decisions.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* For Providers */}
      <section className="bg-muted/50 py-16">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-12">For Service Providers</h2>
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Create Your Profile</h3>
                <p className="text-muted-foreground">
                  Sign up and create a professional profile. Add your qualifications,
                  experience, and portfolio to showcase your skills.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">List Your Services</h3>
                <p className="text-muted-foreground">
                  Create detailed service listings with pricing, availability,
                  and descriptions. Reach customers looking for your expertise.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Receive Requests</h3>
                <p className="text-muted-foreground">
                  Get booking requests from customers in your area.
                  Accept or decline based on your availability.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Grow Your Business</h3>
                <p className="text-muted-foreground">
                  Build your reputation with quality service and good reviews.
                  Track your earnings and expand your customer base.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/signup?role=provider">
              <Button size="lg">
                Become a Provider
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-12">Why Choose Lex Corp Service Hub</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-4 rounded-full bg-primary/10 w-16 h-16 flex items-center justify-center">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Verified Providers</h3>
              <p className="text-sm text-muted-foreground">
                All providers go through a verification process
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 rounded-full bg-primary/10 w-16 h-16 flex items-center justify-center">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">
                Help is always available when you need it
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 rounded-full bg-primary/10 w-16 h-16 flex items-center justify-center">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Local Focus</h3>
              <p className="text-sm text-muted-foreground">
                Supporting local businesses across Botswana
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-primary-foreground/80 mb-8">
            Join thousands of satisfied customers and providers
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/signup">
              <Button variant="secondary" size="lg">
                Create Free Account
              </Button>
            </Link>
            <Link href="/search">
              <Button variant="outline" size="lg" className="border-primary-foreground/20">
                Browse Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}