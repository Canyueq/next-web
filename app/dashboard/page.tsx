"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Mail, Calendar, LogOut, Settings, Globe, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";

type UserProfile = {
  id: string;
  email?: string;
  full_name?: string;
  avatar_url?: string;
  created_at?: string;
  email_verified?: boolean;
};

export default function DashboardPage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login");
        return;
      }

      // Get user data from auth
      const { data: { user: authUser } } = await supabase.auth.getUser();

      if (authUser) {
        let profile = null;
        // Try to get additional profile data (table might not exist yet)
        try {
          const { data } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", authUser.id)
            .single();
          profile = data;
        } catch (error) {
          console.log("Profiles table might not exist yet:", error);
          // Continue without profile data
        }

        setUser({
          id: authUser.id,
          email: authUser.email,
          full_name: authUser.user_metadata?.full_name || profile?.full_name,
          avatar_url: authUser.user_metadata?.avatar_url || profile?.avatar_url,
          created_at: authUser.created_at,
          email_verified: !!authUser.email_confirmed_at,
        });
      }

      setLoading(false);
    };

    fetchUser();
  }, [router]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  const handleResendVerification = async () => {
    if (!user?.email) return;

    setResendLoading(true);
    setResendSuccess(false);

    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: user.email,
      });

      if (error) throw error;

      setResendSuccess(true);
    } catch (err: any) {
      console.error("Failed to resend verification:", err);
    } finally {
      setResendLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Redirecting via useEffect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link href="/" className="text-xl font-semibold flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Portfolio
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="sm">Home</Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="gap-2">
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to your personal dashboard</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* User Profile Card */}
          <Card className="md:col-span-2 border-border/40 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Personal Information
              </CardTitle>
              <CardDescription>Your account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white text-2xl font-bold">
                  {user.full_name?.charAt(0) || user.email?.charAt(0) || "U"}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">{user.full_name || "Anonymous User"}</h3>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span>{user.email}</span>
                      {user.email_verified ? (
                        <span className="inline-flex items-center gap-1 text-xs bg-green-500/10 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full">
                          <CheckCircle className="h-3 w-3" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full">
                          <AlertCircle className="h-3 w-3" />
                          Unverified
                        </span>
                      )}
                    </div>
                    {user.created_at && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Joined {new Date(user.created_at).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </div>
                <Link href="/dashboard/edit">
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="border-border/40 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
              <CardDescription>Your activity overview</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Projects</span>
                  <span className="font-semibold">0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Blog Posts</span>
                  <span className="font-semibold">0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Comments</span>
                  <span className="font-semibold">0</span>
                </div>
              </div>
              <div className="pt-4 border-t border-border/40">
                <p className="text-sm text-muted-foreground">
                  Complete your profile to unlock more features.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-border/40 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Manage your content</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/dashboard/projects">
                <Button variant="outline" className="w-full justify-start">
                  Add Project
                </Button>
              </Link>
              <Link href="/dashboard/blog">
                <Button variant="outline" className="w-full justify-start">
                  Write Blog Post
                </Button>
              </Link>
              <Link href="/dashboard/settings">
                <Button variant="outline" className="w-full justify-start">
                  Account Settings
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="md:col-span-2 border-border/40 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-border/40 p-4 text-center">
                <p className="text-muted-foreground">No recent activity yet</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Start by adding your first project or writing a blog post.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}