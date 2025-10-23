import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarInset, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { BarChart3, Clock, FileText, Home, Smile, Users, VideoIcon } from "lucide-react";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";


export const metadata: Metadata = {
  title: "Audience Insights Signage",
  description: "AI-powered digital signage with real-time audience analytics.",
  icons: [{ rel: "icon", url: "/icon.svg" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          "font-body antialiased min-h-screen bg-background text-foreground"
        )}
        suppressHydrationWarning={true}
      >
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
                 <div className="flex items-center gap-3 p-2">
                    <div className="w-8 h-8">
                        <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M42.4334 128.001C42.4334 128.001 87.2307 55.334 128.001 55.334C168.771 55.334 213.568 128.001 213.568 128.001C213.568 128.001 168.771 200.668 128.001 200.668C87.2307 200.668 42.4334 128.001 42.4334 128.001Z" stroke="hsl(var(--sidebar-primary))" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M128 155.333C143.109 155.333 155.333 143.109 155.333 128C155.333 112.891 143.109 100.667 128 100.667C112.891 100.667 100.667 112.891 100.667 128C100.667 143.109 112.891 155.333 128 155.333Z" stroke="hsl(var(--sidebar-accent))" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <h2 className="text-lg font-bold font-headline text-sidebar-primary">Audience Insights</h2>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href="/">
                                <Home />
                                <span>Dashboard</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href="/dwell-time">
                                <Clock />
                                <span>Dwell Time</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href="/demographics">
                                <Users />
                                <span>Demographics</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href="/sentiment">
                                <Smile />
                                <span>Sentiment</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href="/video-performance">
                                <VideoIcon />
                                <span>Video Performance</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <Link href="/reports">
                                <FileText />
                                <span>Reports</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
          </Sidebar>
          <SidebarInset className="flex flex-col">
            <div className="flex items-center justify-between p-4 border-b bg-card">
              <SidebarTrigger />
            </div>
            <ScrollArea className="flex-grow">
                <div className="p-4 md:p-6">
                    {children}
                </div>
            </ScrollArea>
            </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
