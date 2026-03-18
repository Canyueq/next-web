"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, ArrowRight, Mail, Home } from "lucide-react";
import Link from "next/link";

export default function VerifySuccessPage() {
  const [countdown, setCountdown] = useState(3);
  const router = useRouter();

  useEffect(() => {
    // Start countdown for auto-redirect
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push("/dashboard");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted p-6">
      <Card className="w-full max-w-md border-border/40 bg-background/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
            <CheckCircle className="h-10 w-10 text-green-500" />
          </div>
          <CardTitle className="text-2xl">Email Verified Successfully!</CardTitle>
          <CardDescription>Your email address has been confirmed</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <p className="text-muted-foreground">
              Thank you for verifying your email address. Your account is now fully activated and you can access all features.
            </p>
          </div>

          <div className="rounded-lg border border-border/40 bg-background/60 p-4">
            <h4 className="mb-2 flex items-center gap-2 font-medium">
              <Mail className="h-4 w-4" />
              What's next?
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Complete your profile to personalize your experience</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Explore the dashboard to manage your content</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Start adding your projects and blog posts</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => router.push("/dashboard")}
              className="w-full gap-2"
            >
              Go to Dashboard <ArrowRight className="h-4 w-4" />
            </Button>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Redirecting to dashboard in{" "}
                <span className="font-semibold text-primary">{countdown}</span>{" "}
                second{countdown !== 1 ? "s" : ""}...
              </p>
            </div>

            <div className="flex gap-3">
              <Link href="/" className="flex-1">
                <Button variant="outline" className="w-full gap-2">
                  <Home className="h-4 w-4" />
                  Home
                </Button>
              </Link>
              <Link href="/dashboard/edit" className="flex-1">
                <Button variant="outline" className="w-full gap-2">
                  Complete Profile
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}