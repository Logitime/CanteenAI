"use client";

import * as React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { generateAnalyticsData } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VideoIcon, Download } from "lucide-react";
import VideoPerformanceChart from "@/components/video-performance-chart";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function VideoPerformancePage() {
    const [analyticsData, setAnalyticsData] = React.useState<ReturnType<typeof generateAnalyticsData> | null>(null);

    React.useEffect(() => {
        setAnalyticsData(generateAnalyticsData());
    }, []);

    if (!analyticsData) {
        return <div>Loading...</div>;
    }

    const location = "Mall of Metaphor"; // Example location
    const videoPerformanceData = analyticsData[location].videoPerformance;

    const downloadPdf = () => {
        const doc = new jsPDF();
        doc.text("Video Performance Analytics", 14, 16);
        (doc as any).autoTable({
        head: [['Video', '18-24', '25-34', '35-54', '55+']],
        body: videoPerformanceData.map(v => [v.name, v['18-24'], v['25-34'], v['35-54'], v['55+']]),
        startY: 20,
        });
        doc.save("video-performance.pdf");
    };

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-headline">
                    Video Performance
                </CardTitle>
                <div className="flex items-center gap-2">
                    <VideoIcon className="w-5 h-5 text-muted-foreground" />
                    <Button onClick={downloadPdf} size="sm" variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Audience count by age group for each video.</p>
                <VideoPerformanceChart data={videoPerformanceData} />

                <div className="mt-6">
                    <h3 className="text-md font-semibold mb-2">Data Table</h3>
                    <div className="border rounded-md">
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Video</TableHead>
                            <TableHead className="text-right">18-24</TableHead>
                            <TableHead className="text-right">25-34</TableHead>
                            <TableHead className="text-right">35-54</TableHead>
                            <TableHead className="text-right">55+</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {videoPerformanceData.map((v) => (
                            <TableRow key={v.name}>
                                <TableCell className="font-medium">{v.name}</TableCell>
                                <TableCell className="text-right">{v['18-24']}</TableCell>
                                <TableCell className="text-right">{v['25-34']}</TableCell>
                                <TableCell className="text-right">{v['35-54']}</TableCell>
                                <TableCell className="text-right">{v['55+']}</TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                    </div>
                </div>
            </CardContent>
      </Card>
    </div>
  );
}
