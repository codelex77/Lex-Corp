import Link from "next/link";
import MainLayout from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Search,
  Calendar,
  MessageSquare,
  Star,
  Shield,
  Clock,
  ArrowRight,
  CheckCircle,
  Wrench,
  Zap,
  Sparkles,
  Truck,
  Hammer,
  Flower2,
  Scissors,
  UtensilsCrossed,
  Circle,
} from "lucide-react";
import { CATEGORIES, LOCATIONS } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  Wrench,
  Zap,
  Sparkles,
  Flower2,
  Paintbrush: Hammer,
  Hammer,
  Truck,
  Scissors,
  UtensilsCrossed,
  Circle,
};

export default function HomePage() {
  const featuredCategories = CATEGORIES.slice(0, 6);

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 md:py-32">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Find Trusted Local Service Providers in{" "}
              <span className="text-primary">Botswana</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
              Connect with verified plumbers, electricians, cleaners, and more.
              Book services easily and support local businesses.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/search">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  <Search className="h-4 w-4" />
                  Find Services
                </Button>
              </Link>
              <Link href="/become-provider">
                <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2">
                  Become a Provider
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y py-12">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">Service Providers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">2,000+</div>
              <div className="text-sm text-muted-foreground">Completed Jobs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">4.8</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">12</div>
              <div className="text-sm text-muted-foreground">Cities Covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Popular Services</h2>
            <p className="mt-4 text-muted-foreground">
              Find experts for any job, from routine maintenance to specialized work
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredCategories.map((category) => {
              const IconComponent = iconMap[category.icon] || Circle;
              return (
                <Link key={category.value} href={`/search?category=${category.value}`}>
                  <Card className="group cursor-pointer transition-all hover:border-primary hover:shadow-md">
                    <CardContent className="flex flex-col items-center justify-center p-6">
                      <div className="mb-3 rounded-full bg-primary/10 p-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <span className="font-medium text-center">{category.label}</span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
            <p className="mt-4 text-muted-foreground">
              Getting help is simple. Follow these easy steps
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Search & Discover</h3>
              <p className="text-muted-foreground">
                Browse through hundreds of verified service providers by category,
                location, and ratings
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Book & Schedule</h3>
              <p className="text-muted-foreground">
                Choose a provider that fits your needs and schedule a time that
                works for you
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Get It Done</h3>
              <p className="text-muted-foreground">
                Receive quality service, pay securely, and leave a review to help
                others
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-6">
                Why Choose Lex Corp Service Hub?
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Verified Providers</h3>
                    <p className="text-sm text-muted-foreground">
                      All service providers go through a verification process to
                      ensure quality and trustworthiness
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Star className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Real Reviews</h3>
                    <p className="text-sm text-muted-foreground">
                      Read genuine reviews from real customers to make informed
                      decisions
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="rounded-full bg-primary/10 p-2">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Direct Communication</h3>
                    <p className="text-sm text-muted-foreground">
                      Chat directly with providers to discuss your needs before
                      booking
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Easy Booking</h3>
                    <p className="text-sm text-muted-foreground">
                      Schedule appointments that fit your calendar with real-time
                      availability
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">🔧</div>
                  <h3 className="text-2xl font-bold mb-2">Your Trusted Partner</h3>
                  <p className="text-muted-foreground">
                    Serving communities across Botswana with reliable, local
                    service providers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Ready to get started?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers and providers on Lex Corp
              Service Hub
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Create Free Account
                </Button>
              </Link>
              <Link href="/search">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-primary-foreground/20 hover:bg-primary-foreground/10"
                >
                  Browse Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-t">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Verified Providers</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Secure Payments</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}