import SettingsForm from "@/components/settings-form";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center justify-between p-4 border-b bg-card">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8">
            <svg
              viewBox="0 0 256 256"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M42.4334 128.001C42.4334 128.001 87.2307 55.334 128.001 55.334C168.771 55.334 213.568 128.001 213.568 128.001C213.568 128.001 168.771 200.668 128.001 200.668C87.2307 200.668 42.4334 128.001 42.4334 128.001Z"
                stroke="hsl(var(--primary))"
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M128 155.333C143.109 155.333 155.333 143.109 155.333 128C155.333 112.891 143.109 100.667 128 100.667C112.891 100.667 100.667 112.891 100.667 128C100.667 143.109 112.891 155.333 128 155.333Z"
                stroke="hsl(var(--accent))"
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h1 className="text-xl font-bold font-headline text-primary">
            Settings
          </h1>
        </div>
        <Button asChild variant="outline">
          <Link href="/">
            <Home className="mr-2" />
            Back to Dashboard
          </Link>
        </Button>
      </header>
      <main className="flex-grow p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <SettingsForm />
        </div>
      </main>
    </div>
  );
}
