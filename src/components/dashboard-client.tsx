"use client";

import * as React from "react";
import {
  locations,
  audiences,
  videoData,
  analyticsData,
  defaultVideo,
  type Audience,
  type VideoContent,
} from "@/lib/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Clock, MapPin, Settings, Smile, Users, LineChart, VideoIcon } from "lucide-react";
import VideoPlayer from "./video-player";
import DemographicsSimulator from "./demographics-simulator";
import DwellTimeChart from "./dwell-time-chart";
import DemographicsChart from "./demographics-chart";
import SentimentChart from "./sentiment-chart";
import { Button } from "./ui/button";
import Link from "next/link";
import EngagementTrendChart from "./engagement-trend-chart";
import VideoPerformanceChart from "./video-performance-chart";

type AnalyticsData = (typeof analyticsData)[keyof typeof analyticsData];

export default function DashboardClient() {
  const [selectedLocation, setSelectedLocation] = React.useState(locations[0]);
  const [currentAudience, setCurrentAudience] = React.useState<Audience | null>(
    null
  );
  const [currentVideo, setCurrentVideo] =
    React.useState<VideoContent>(defaultVideo);
  const [currentAnalytics, setCurrentAnalytics] =
    React.useState<AnalyticsData>(analyticsData[selectedLocation as keyof typeof analyticsData]);

  React.useEffect(() => {
    setCurrentAnalytics(analyticsData[selectedLocation as keyof typeof analyticsData]);
    setCurrentAudience(null);
  }, [selectedLocation]);

  React.useEffect(() => {
    if (currentAudience) {
      const bestMatch =
        videoData.find(
          (v) =>
            v.target.ageGroup === currentAudience.ageGroup &&
            (v.target.gender === currentAudience.gender ||
              v.target.gender === "Any")
        ) ||
        videoData.find(
          (v) =>
            v.target.ageGroup === currentAudience.ageGroup &&
            v.target.gender === "Any"
        ) ||
        defaultVideo;
      setCurrentVideo(bestMatch);
    } else {
      setCurrentVideo(defaultVideo);
    }
  }, [currentAudience]);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center justify-between p-4 border-b bg-card">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8">
            <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.4334 128.001C42.4334 128.001 87.2307 55.334 128.001 55.334C168.771 55.334 213.568 128.001 213.568 128.001C213.568 128.001 168.771 200.668 128.001 200.668C87.2307 200.668 42.4334 128.001 42.4334 128.001Z" stroke="hsl(var(--primary))" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M128 155.333C143.109 155.333 155.333 143.109 155.333 128C155.333 112.891 143.109 100.667 128 100.667C112.891 100.667 100.667 112.891 100.667 128C100.667 143.109 112.891 155.333 128 155.333Z" stroke="hsl(var(--accent))" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="text-xl font-bold font-headline text-primary">
            Audience Insights Signage
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-64">
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="font-semibold">
                <MapPin className="mr-2" />
                <SelectValue placeholder="Select Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc} value={loc}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button asChild variant="ghost" size="icon">
            <Link href="/settings">
              <Settings />
              <span className="sr-only">Settings</span>
            </Link>
          </Button>
        </div>
      </header>

      <div className="flex-grow p-4 md:p-6 grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 flex flex-col gap-6">
          <VideoPlayer video={currentVideo} audience={currentAudience} />
           <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-headline">
                    Video Performance
                </CardTitle>
                <VideoIcon className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Audience count by age group for each video.</p>
                <VideoPerformanceChart data={currentAnalytics.videoPerformance} />
            </CardContent>
          </Card>
          <DemographicsSimulator onDetect={setCurrentAudience} />
        </div>

        <div className="lg:col-span-2 flex flex-col gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-headline">
                Location Analytics
              </CardTitle>
              <BarChart3 className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="flex items-center text-md font-semibold mb-2">
                  <Clock className="mr-2 h-4 w-4" /> Dwell Time by Demographic
                </h3>
                <p className="text-sm text-muted-foreground mb-4">Average time spent viewing (in seconds).</p>
                <DwellTimeChart data={currentAnalytics.dwellTime} />
              </div>
              <div>
                <h3 className="flex items-center text-md font-semibold mb-2">
                  <Users className="mr-2 h-4 w-4" /> Gender Distribution
                </h3>
                <DemographicsChart data={currentAnalytics.demographics} />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-headline">
                    Audience Sentiment
                </CardTitle>
                <Smile className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Sentiment distribution for the current location.</p>
                <SentimentChart data={currentAnalytics.sentiment} />
            </CardContent>
          </Card>
             <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-headline">
                    Engagement Trend
                </CardTitle>
                <LineChart className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Audience count by age group over the last hour.</p>
                <EngagementTrendChart data={currentAnalytics.engagementTrend} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
