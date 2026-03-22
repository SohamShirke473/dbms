'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/lib/auth-context';

export default function Home() {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      title: 'For NGOs',
      description: 'Create campaigns, manage influencer collaborations, and track impact metrics all in one place.',
      benefits: [
        'Easy campaign creation',
        'Connect with influencers',
        'Track performance metrics',
        'Generate impact reports',
      ],
      cta: 'Get Started as NGO',
      href: isAuthenticated ? '/dashboard' : '/register',
    },
    {
      title: 'For Influencers',
      description: 'Discover meaningful campaigns aligned with your values and earn while supporting causes.',
      benefits: [
        'Find campaigns by category',
        'Manage applications',
        'Track earnings',
        'Build portfolio',
      ],
      cta: 'Get Started as Influencer',
      href: isAuthenticated ? '/dashboard' : '/register',
    },
  ];

  const stats = [
    { label: 'Active Campaigns', value: '250+' },
    { label: 'Influencers Connected', value: '5,000+' },
    { label: 'Total Reach', value: '150M+' },
    { label: 'Communities Impacted', value: '500+' },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">NGO Connect</h1>
          <div className="flex gap-4">
            {isAuthenticated ? (
              <Link href="/dashboard">
                <Button className="bg-primary hover:bg-primary/90">Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline">Sign In</Button>
                </Link>
                <Link href="/register">
                  <Button className="bg-primary hover:bg-primary/90">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background via-background to-primary/5 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
              Connect for Impact
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Bridge NGOs and influencers to create meaningful campaigns that drive real social change
            </p>
          </div>

          <div className="flex justify-center gap-4 flex-wrap">
            {!isAuthenticated && (
              <>
                <Link href="/register">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Get Started
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline">
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Designed for Both
            </h3>
            <p className="text-muted-foreground">
              Whether you're an NGO looking to amplify your message or an influencer supporting causes, we have you covered
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="p-8 flex flex-col">
                <h4 className="text-2xl font-bold text-foreground mb-3">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground mb-6 flex-1">
                  {feature.description}
                </p>

                <ul className="space-y-2 mb-8">
                  {feature.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <span className="text-primary font-bold">✓</span>
                      <span className="text-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <Link href={feature.href} className="w-full">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    {feature.cta}
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-24 bg-sidebar text-sidebar-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12">
            Growing Impact Every Day
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold text-sidebar-accent mb-2">
                  {stat.value}
                </p>
                <p className="text-sidebar-foreground/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-foreground mb-4">
            Ready to Make a Difference?
          </h3>
          <p className="text-muted-foreground mb-8 text-lg">
            Join thousands of NGOs and influencers creating positive change together
          </p>

          {!isAuthenticated ? (
            <Link href="/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Create Your Account
              </Button>
            </Link>
          ) : (
            <Link href="/dashboard">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Go to Dashboard
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sidebar text-sidebar-foreground border-t border-sidebar-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">NGO Connect</h4>
              <p className="text-sm opacity-80">
                Connecting NGOs with influencers for meaningful social impact
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:opacity-100">Features</a></li>
                <li><a href="#" className="hover:opacity-100">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:opacity-100">About</a></li>
                <li><a href="#" className="hover:opacity-100">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:opacity-100">Privacy</a></li>
                <li><a href="#" className="hover:opacity-100">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-sidebar-border pt-8 text-center text-sm opacity-80">
            <p>&copy; 2024 NGO Connect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
