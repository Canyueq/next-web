"use client";

import { useState, useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { LogIn, UserPlus, User, LogOut, ChevronDown, Settings, Edit, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
      if (session?.user) {
        setEmailVerified(!!session.user.email_confirmed_at);
      }
      setLoading(false);
    };

    fetchUser();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      if (session?.user) {
        setEmailVerified(!!session.user.email_confirmed_at);
      } else {
        setEmailVerified(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (loading) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="text-xl font-semibold">Portfolio</div>
          <div className="h-8 w-24 animate-pulse rounded bg-muted"></div>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <Link href="/" className="text-xl font-semibold">
          Portfolio
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="#about" className="text-sm hover:text-primary transition-colors">
            About
          </Link>
          <Link href="#projects" className="text-sm hover:text-primary transition-colors">
            Projects
          </Link>
          <Link href="#contact" className="text-sm hover:text-primary transition-colors">
            Contact
          </Link>
          <div className="flex items-center gap-2">
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-2"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <User className="h-4 w-4" />
                  {user.email?.split('@')[0] || 'User'}
                  <ChevronDown className={`h-3 w-3 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </Button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-lg border border-border/40 bg-background/95 backdrop-blur-lg shadow-lg z-50 overflow-hidden">
                    <div className="p-3 border-b border-border/40">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white text-sm font-bold">
                          {user.email?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{user.email}</p>
                          <div className="flex items-center gap-1 mt-1">
                            {emailVerified ? (
                              <span className="inline-flex items-center gap-1 text-xs text-green-600">
                                <CheckCircle className="h-3 w-3" />
                                Verified
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs text-amber-600">
                                <AlertCircle className="h-3 w-3" />
                                Unverified
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-1">
                      <Link href="/dashboard" onClick={() => setDropdownOpen(false)}>
                        <button className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted/80 flex items-center gap-2">
                          <User className="h-4 w-4" />
                          Dashboard
                        </button>
                      </Link>
                      <Link href="/dashboard/edit" onClick={() => setDropdownOpen(false)}>
                        <button className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted/80 flex items-center gap-2">
                          <Edit className="h-4 w-4" />
                          Edit Profile
                        </button>
                      </Link>
                      <Link href="/dashboard/settings" onClick={() => setDropdownOpen(false)}>
                        <button className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted/80 flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          Settings
                        </button>
                      </Link>
                    </div>

                    <div className="p-1 border-t border-border/40">
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          handleSignOut();
                        }}
                        className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-destructive/10 hover:text-destructive flex items-center gap-2"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/register">
                  <Button size="sm" variant="outline" className="gap-2">
                    <UserPlus className="h-4 w-4" />
                    Sign Up
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="sm" className="gap-2">
                    <LogIn className="h-4 w-4" />
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}