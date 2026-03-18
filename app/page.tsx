"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, BarChart3, Cpu, Zap, ArrowRight, Mail, Github, Linkedin, User } from "lucide-react";
import { supabase } from "@/lib/supabase";

// Dynamically import Three.js background to avoid SSR
const ThreeBackground = dynamic(() => import("@/components/ThreeBackground"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-gradient-to-br from-background to-muted" />,
});

// Dynamically import ECharts component
const EChartsComponent = dynamic(() => import("@/components/EChartsComponent"), {
  ssr: false,
  loading: () => <div className="h-64 w-full animate-pulse rounded-lg bg-muted" />,
});

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
      setLoading(false);
    };

    fetchUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Three.js Background */}
      <div className="absolute inset-0 z-0">
        <ThreeBackground />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center min-h-[80vh] text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-border/40 bg-background/80 px-4 py-2 text-sm backdrop-blur-sm">
            <Globe className="mr-2 h-4 w-4" />
            Welcome to my digital space
          </div>
          <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl">
            Crafting{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Digital Experiences
            </span>
          </h1>
          <p className="mb-10 max-w-2xl text-lg text-muted-foreground">
            I'm a passionate developer creating modern web applications with cutting-edge
            technologies. This showcase blends minimal design with interactive 3D visuals and data
            visualization.
          </p>
          <div className="flex flex-wrap gap-4">
            {user ? (
              <Link href="/dashboard">
                <Button size="lg" className="gap-2">
                  <User className="h-4 w-4" />
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/dashboard/projects">
                  <Button size="lg" className="gap-2">
                    Explore my work <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="mailto:contact@example.com">
                  <Button size="lg" variant="outline" className="gap-2">
                    <Mail className="h-4 w-4" />
                    Get in touch
                  </Button>
                </a>
              </>
            )}
          </div>
        </section>

        {/* Stats Section */}
        <section id="about" className="my-24">
          <h2 className="mb-12 text-center text-3xl font-bold">By the numbers</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card className="border-border/40 bg-background/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-primary" />
                  Projects
                </CardTitle>
                <CardDescription>Completed software projects</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold">42+</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Ranging from web apps to open-source libraries
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/40 bg-background/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Experience
                </CardTitle>
                <CardDescription>Years in development</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold">5+</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Professional experience across multiple tech stacks
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/40 bg-background/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Contributions
                </CardTitle>
                <CardDescription>Open source contributions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold">128</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Commits to various repositories
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Data Visualization Section */}
        <section id="projects" className="my-24">
          <h2 className="mb-12 text-center text-3xl font-bold">Data Visualization</h2>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Card className="border-border/40 bg-background/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Technology Usage</CardTitle>
                <CardDescription>My preferred tech stack distribution</CardDescription>
              </CardHeader>
              <CardContent className="h-64">
                <EChartsComponent />
              </CardContent>
            </Card>
            <Card className="border-border/40 bg-background/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Project Timeline</CardTitle>
                <CardDescription>Development activity over the past year</CardDescription>
              </CardHeader>
              <CardContent className="h-64 flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="mx-auto h-12 w-12 text-muted-foreground" />
                  <p className="mt-4 text-muted-foreground">
                    Interactive timeline chart would appear here
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="my-24 text-center">
          <h2 className="mb-6 text-3xl font-bold">Let's connect</h2>
          <p className="mb-10 max-w-xl mx-auto text-muted-foreground">
            Interested in collaboration or just want to chat about technology? Feel free to reach
            out.
          </p>
          <div className="flex justify-center gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="h-12 w-12">
                <Github className="h-5 w-5" />
              </Button>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="h-12 w-12">
                <Linkedin className="h-5 w-5" />
              </Button>
            </a>
            <a href="mailto:contact@example.com">
              <Button variant="outline" size="icon" className="h-12 w-12">
                <Mail className="h-5 w-5" />
              </Button>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
