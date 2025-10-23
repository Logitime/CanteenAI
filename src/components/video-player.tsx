
"use client";

import type { Audience, VideoContent } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Film, Tag, UserCheck, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoPlayerProps {
  video: VideoContent;
  audience: Audience | null;
  className?: string;
}

export default function VideoPlayer({ video, audience, className }: VideoPlayerProps) {
  return (
    <Card className={cn("overflow-hidden flex flex-col", className)}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-headline flex items-center">
            <Film className="mr-2" /> Now Playing
        </CardTitle>
        {audience && (
             <div className="flex items-center text-sm font-medium text-primary px-3 py-1 rounded-full bg-primary/10">
                <UserCheck className="mr-2 h-4 w-4" />
                Target: {audience.label}
            </div>
        )}
      </CardHeader>
      <CardContent className="p-0 md:p-6 md:pt-0 grid grid-cols-1 md:grid-cols-5 gap-4 flex-grow">
        <div className="md:col-span-3 aspect-video bg-secondary rounded-b-lg md:rounded-lg overflow-hidden flex items-center justify-center">
          <video
            key={video.videoUrl}
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={video.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="md:col-span-2 p-6 md:p-0 flex flex-col justify-center">
            <div className="flex items-center text-lg font-semibold font-headline mb-1 text-primary">
                <Tag className="mr-2 h-5 w-5"/>
                {video.productName}
            </div>
            <p className="text-sm text-muted-foreground flex">
                <Info className="mr-2 h-4 w-4 mt-0.5 shrink-0"/>
                <span>{video.productDescription}</span>
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
