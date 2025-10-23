
"use client";

import * as React from "react";
import {
  locations,
  videoData,
  defaultVideo,
  type Audience,
  type VideoContent,
  generateAnalyticsData,
} from "@/lib/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Settings, LineChart } from "lucide-react";
import VideoPlayer from "./video-player";
import { Button } from "./ui/button";
import Link from "next/link";
import EngagementTrendChart from "./engagement-trend-chart";

type AnalyticsData = ReturnType<typeof generateAnalyticsData>[keyof ReturnType<typeof generateAnalyticsData>];

export default function DashboardClient() {
  const [selectedLocation, setSelectedLocation] = React.useState(locations[0]);
  const [currentAudience, setCurrentAudience] = React.useState<Audience | null>(
    null
  );
  const [currentVideo, setCurrentVideo] =
    React.useState<VideoContent>(defaultVideo);
  
  const [analyticsData, setAnalyticsData] = React.useState<ReturnType<typeof generateAnalyticsData> | null>(null);
  const [currentAnalytics, setCurrentAnalytics] = React.useState<AnalyticsData | null>(null);

  React.useEffect(() => {
    // Generate data on the client to avoid hydration issues
    const data = generateAnalyticsData();
    setAnalyticsData(data);
    setCurrentAnalytics(data[selectedLocation as keyof typeof data]);
  }, []);

  React.useEffect(() => {
    if (analyticsData) {
      setCurrentAnalytics(analyticsData[selectedLocation as keyof typeof analyticsData]);
    }
    setCurrentAudience(null);
  }, [selectedLocation, analyticsData]);

  React.useEffect(() => {
    const locationVideos = videoData.filter(v => v.location === selectedLocation);

    if (currentAudience) {
      const bestMatch =
        locationVideos.find(
          (v) =>
            v.target.ageGroup === currentAudience.ageGroup &&
            (v.target.gender === currentAudience.gender ||
              v.target.gender === "Any")
        ) ||
        locationVideos.find(
          (v) =>
            v.target.ageGroup === currentAudience.ageGroup &&
            v.target.gender === "Any"
        ) ||
        defaultVideo;
      setCurrentVideo(bestMatch);
    } else {
        const defaultForLocation = locationVideos.find(v => v.target.ageGroup === 'Any' && v.target.gender === 'Any') || defaultVideo;
        setCurrentVideo(defaultForLocation);
    }
  }, [currentAudience, selectedLocation]);

  if (!currentAnalytics) {
    return <div className="p-4">Loading analytics...</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline text-primary">
            Audience Insights Dashboard
        </h1>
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
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 flex flex-col">
          <VideoPlayer video={currentVideo} audience={currentAudience} className="flex-grow" />
        </div>
        <div className="lg:col-span-2 flex flex-col">
          <Card className="flex-grow flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-headline">
                    Engagement Trend
                </CardTitle>
                <LineChart className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="flex-grow flex flex-col">
                <p className="text-sm text-muted-foreground mb-4">Audience count by age group over the last 24 hours.</p>
                <div className="flex-grow">
                    <EngagementTrendChart data={currentAnalytics.engagementTrend} />
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
